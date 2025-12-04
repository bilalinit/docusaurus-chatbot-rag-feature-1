import os
import asyncio
import argparse
from dotenv import load_dotenv
from qdrant_client import QdrantClient, models
from backend.database import get_embedding # Assuming backend.database is in PYTHONPATH
import markdown

# Load environment variables
load_dotenv()

# Initialize Qdrant Client (from backend.database if shared)
qdrant_client = QdrantClient(
    url=os.getenv("QDRANT_URL"),
    api_key=os.getenv("QDRANT_API_KEY"),
)

COLLECTION_NAME = "book_content"
VECTOR_SIZE = 768  # For models/text-embedding-004

async def recreate_qdrant_collection():
    """Recreates the Qdrant collection."""
    qdrant_client.recreate_collection(
        collection_name=COLLECTION_NAME,
        vectors_config=models.VectorParams(size=VECTOR_SIZE, distance=models.Distance.COSINE),
    )
    print(f"Collection '{COLLECTION_NAME}' recreated.")

async def ingest_documents(docs_path: str):
    """
    Walks through the specified directory, reads markdown files,
    chunks content, generates embeddings, and upserts to Qdrant.
    """
    if not os.path.exists(docs_path):
        print(f"Error: Documentation path '{docs_path}' does not exist.")
        return

    await recreate_qdrant_collection()

    points = []
    for root, _, files in os.walk(docs_path):
        for filename in files:
            if filename.endswith(".md") or filename.endswith(".mdx"):
                filepath = os.path.join(root, filename)
                with open(filepath, "r", encoding="utf-8") as f:
                    content = f.read()

                # Convert MDX to plain text (simple approach, might need more sophisticated parsing)
                plain_text_content = markdown.markdown(content) # Basic Markdown to HTML, then strip tags
                plain_text_content = "".join(BeautifulSoup(plain_text_content, "html.parser").findAll(text=True))


                # Simple chunking for now
                chunks = [plain_text_content[i:i + 1000] for i in range(0, len(plain_text_content), 1000)]

                for i, chunk in enumerate(chunks):
                    embedding = await get_embedding(chunk)
                    if embedding:
                        points.append(
                            models.PointStruct(
                                vector=embedding,
                                payload={
                                    "filename": filepath,
                                    "text": chunk,
                                    "chunk_number": i,
                                }
                            )
                        )
                    if len(points) >= 100: # Batch upsert
                        qdrant_client.upsert(
                            collection_name=COLLECTION_NAME,
                            wait=True,
                            points=points
                        )
                        print(f"Upserted {len(points)} points from {filepath}")
                        points = []
    
    # Upsert any remaining points
    if points:
        qdrant_client.upsert(
            collection_name=COLLECTION_NAME,
            wait=True,
            points=points
        )
        print(f"Upserted {len(points)} remaining points.")

    print(f"Document ingestion complete for path: {docs_path}")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Ingest markdown documents into Qdrant.")
    parser.add_argument("--docs_path", type=str, required=True, help="Path to the directory containing markdown documents.")
    args = parser.parse_args()

    asyncio.run(ingest_documents(args.docs_path))
