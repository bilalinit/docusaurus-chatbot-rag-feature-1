import os
import uvicorn
import logging
from dotenv import load_dotenv
from fastapi import FastAPI, Request, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional, Dict, Any

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

from openai import AsyncOpenAI
from openai_agents import OpenAIChatCompletionsModel, RunConfig

from backend.database import get_embedding, qdrant_client, initialize_db_pool, save_chat_message, get_chat_history
# Assuming Message and ChatInput are defined in a models.py or similar
# For now, let's define them directly as in the spec
from pydantic import BaseModel

load_dotenv()

# Initialize DB pool
initialize_db_pool()

app = FastAPI()

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"], # Frontend URLs
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# OpenAI Agents Configuration
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY not set in environment variables")

client = AsyncOpenAI(
    api_key=GEMINI_API_KEY,
    base_url="https://generativelanguage.googleapis.com/v1beta/openai/"
)

model = OpenAIChatCompletionsModel(
    model="gemini-2.5-flash",
    openai_client=client
)

config = RunConfig(
    model=model,
    model_provider=client,
)

# Pydantic Models for Chat
class Message(BaseModel):
    role: str
    content: str

class ChatInput(BaseModel):
    user_query: str
    selected_text: Optional[str] = None
    chat_history: Optional[List[Message]] = []

# Pydantic Models for Guardrails
class ContentCheckOutput(BaseModel):
    is_prohibited: bool
    category: Optional[str] = None
    reasoning: Optional[str] = None

class TopicCheckOutput(BaseModel):
    is_book_related: bool
    is_general_chat: bool
    reasoning: Optional[str] = None

class AgentResponse(BaseModel):
    output: str
    chat_id: Optional[int] = None

# Placeholder for actual user data from auth service (e.g., after JWT validation)
def get_current_user(request: Request) -> Dict[str, Any]:
    """
    Placeholder: This function would extract and validate a JWT token from
    the Authorization header or a cookie, and return the user's information.
    For now, it returns a mock user.
    """
    # In a real app, you would decode and validate the JWT here
    # For now, we'll return a mock user or extract from a simple header
    auth_header = request.headers.get("Authorization")
    if auth_header and auth_header.startswith("Bearer mock_jwt_for_user_1"):
        return {"id": 1, "email": "user1@example.com", "softwareBackground": "Python", "programmingExperience": "Advanced"}
    if auth_header and auth_header.startswith("Bearer mock_jwt_for_user_2"):
        return {"id": 2, "email": "user2@example.com", "softwareBackground": "None", "programmingExperience": "Beginner"}
    
    # Mock user for unauthenticated requests, or if auth fails
    return {"id": 0, "email": "anonymous@example.com", "softwareBackground": "None", "programmingExperience": "None"}


@app.get("/")
async def read_root():
    return {"message": "FastAPI RAG Backend"}

@app.post("/api/chat", response_model=AgentResponse)
async def chat(input: ChatInput, current_user: Dict[str, Any] = Depends(get_current_user)):
    user_query = input.user_query
    selected_text = input.selected_text
    chat_history = input.chat_history

    user_background_text = f"The user has {current_user.get('programmingExperience', 'None')} programming experience and a background in {current_user.get('softwareBackground', 'None')}."

    # 1. Generate query embedding
    query_embedding = await get_embedding(user_query)

    # 2. Search Qdrant for relevant context
    context_text = ""
    if query_embedding:
        search_results = qdrant_client.search(
            collection_name="book_content",
            query_vector=query_embedding,
            limit=5,
            score_threshold=0.7
        )
        context_text = "\n\n".join([f"Context {i+1}:\n{hit.payload['text']}" for i, hit in enumerate(search_results)])

    # Add selected text to context if available
    if selected_text:
        context_text = f"## Selected Text Context:\n{selected_text}\n\n{context_text}"

    # 3. Augment prompt with context + user background
    instructions = f"""You are an AI tutor for Physical AI and Robotics.

## Context from the book:
{context_text if context_text else "No relevant context found from the book."} 

## User Background:
{user_background_text}

## Guidelines:
- Answer based on context provided.
- Adapt explanations to user's background.
- If insufficient context from the book, state so politely and offer general knowledge if appropriate.
- Maintain a helpful and informative tone.
"""
    
    # Prepare messages for the agent, including chat history
    messages_for_agent = []
    for msg in chat_history:
        messages_for_agent.append({"role": msg.role, "content": msg.content})
    messages_for_agent.append({"role": "user", "content": user_query})

    # Guardrail: Content Safety Check (placeholder)
    # In a real scenario, this would involve calling a separate agent/model
    content_safety_check = ContentCheckOutput(is_prohibited=False)
    if "politics" in user_query.lower() or "sex" in user_query.lower(): # Simple keyword check
        content_safety_check = ContentCheckOutput(is_prohibited=True, category="HARM_CATEGORY_UNSPECIFIED", reasoning="Contains prohibited keywords")

    if content_safety_check.is_prohibited:
        agent_output = f"I cannot respond to queries related to {content_safety_check.category}. Please ask about Physical AI and Robotics."
        await save_chat_message(current_user["id"], user_query, agent_output)
        return AgentResponse(output=agent_output)

    # Guardrail: Topic Relevance Check (placeholder)
    # In a real scenario, this would involve calling a separate agent/model
    topic_relevance_check = TopicCheckOutput(is_book_related=True, is_general_chat=False)
    # A more sophisticated check would use embeddings or a separate model
    if "current events" in user_query.lower() or "latest news" in user_query.lower():
        topic_relevance_check = TopicCheckOutput(is_book_related=False, is_general_chat=True, reasoning="Query is not directly book-related.")

    if not topic_relevance_check.is_book_related and not topic_relevance_check.is_general_chat:
         agent_output = "I can only answer questions related to the documentation content or general knowledge. Please rephrase your query."
         await save_chat_message(current_user["id"], user_query, agent_output)
         return AgentResponse(output=agent_output)

    # 4. Generate response via Gemini agent
    # Using a simplified agent.run for direct prompt, actual guardrails would be integrated here
    try:
        response_content = await client.chat.completions.create(
            model="gemini-2.5-flash",
            messages=[{"role": "system", "content": instructions}] + messages_for_agent
        )
        agent_output = response_content.choices[0].message.content
    except Exception as e:
        logger.error(f"Error generating agent response: {e}")
        agent_output = "I am sorry, I am currently unable to provide a response."

    # Save chat message (assuming user_id 0 for anonymous or mock user)
    await save_chat_message(current_user["id"], user_query, agent_output)

    return AgentResponse(output=agent_output)


@app.get("/api/chat/history")
async def get_user_chat_history(current_user: Dict[str, Any] = Depends(get_current_user)):
    if current_user["id"] == 0:
        raise HTTPException(status_code=401, detail="Authentication required to view chat history.")
    
    history = await get_chat_history(current_user["id"])
    return history

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
