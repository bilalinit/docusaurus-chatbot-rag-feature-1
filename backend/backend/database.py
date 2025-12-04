import os
import asyncio
import logging
from dotenv import load_dotenv
from typing import List, Dict, Any, Optional

import google.generativeai as genai
from qdrant_client import QdrantClient, models
from psycopg2 import pool

logger = logging.getLogger(__name__)

# Load environment variables
load_dotenv()

# Configure Gemini API
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

# Initialize Qdrant Client
qdrant_client = QdrantClient(
    url=os.getenv("QDRANT_URL"),
    api_key=os.getenv("QDRANT_API_KEY"),
)

# PostgreSQL Connection Pool
db_pool = None

def initialize_db_pool():
    global db_pool
    if db_pool is None:
        db_pool = pool.SimpleConnectionPool(
            minconn=1,
            maxconn=10,
            dsn=os.getenv("DATABASE_URL")
        )
    return db_pool

async def get_embedding(text: str) -> List[float]:
    """Generates an embedding for the given text using Gemini."""
    try:
        response = genai.embed_content(
            model="models/text-embedding-004",
            content=text,
            task_type="retrieval_document"
        )
        return response["embedding"]
    except Exception as e:
        logger.error(f"Error generating embedding: {e}")
        return []

async def get_db_connection():
    """Get a connection from the PostgreSQL pool."""
    if db_pool is None:
        initialize_db_pool()
    conn = db_pool.getconn()
    try:
        yield conn
    finally:
        db_pool.putconn(conn)

async def save_chat_message(user_id: int, message: str, response: str):
    """Saves a chat message and its response to the database."""
    async for conn in get_db_connection():
        with conn.cursor() as cur:
            cur.execute(
                "INSERT INTO chat_history (user_id, message, response) VALUES (%s, %s, %s)",
                (user_id, message, response)
            )
            conn.commit()

async def get_chat_history(user_id: int, limit: int = 100) -> List[Dict[str, Any]]:
    """Retrieves chat history for a given user."""
    async for conn in get_db_connection():
        with conn.cursor(cursor_factory=DictCursor) as cur: # type: ignore
            cur.execute(
                "SELECT id, message, response, created_at FROM chat_history WHERE user_id = %s ORDER BY created_at ASC LIMIT %s",
                (user_id, limit)
            )
            return cur.fetchall()

if __name__ == "__main__":
    # Example usage (for testing purposes)
    async def main():
        logger.info("Initializing clients and DB pool...")
        initialize_db_pool()

        # Example embedding
        # text_to_embed = "Hello, world!"
        # embedding = await get_embedding(text_to_embed)
        # logger.info(f"Embedding for '{text_to_embed}': {embedding[:5]}...") # Print first 5 elements

        # Example Qdrant operation (ensure collection exists or create it)
        # collection_name = "test_collection"
        # try:
        #     qdrant_client.recreate_collection(
        #         collection_name=collection_name,
        #         vectors_config=models.VectorParams(size=768, distance=models.Distance.COSINE),
        #     )
        #     logger.info(f"Collection '{collection_name}' recreated.")
        # except Exception as e:
        #     logger.error(f"Could not recreate collection: {e}")

        # Example DB operations (requires users and chat_history tables to exist)
        # user_id = 1 # Replace with an actual user ID from your 'users' table
        # await save_chat_message(user_id, "Hello from test!", "Hi there!")
        # history = await get_chat_history(user_id)
        # logger.info(f"Chat History for user {user_id}: {history}")

        logger.info("Done.")

    # To run the async main function
    asyncio.run(main())

