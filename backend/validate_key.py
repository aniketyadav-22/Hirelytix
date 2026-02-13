import os
import sys
# Add the current directory to sys.path so we can import app modules
sys.path.append(os.getcwd())

from app.core.config import settings
from langchain_groq import ChatGroq

try:
    print(f"Testing Groq API Key: {settings.GROQ_API_KEY[:4]}...{settings.GROQ_API_KEY[-4:]}")
    llm = ChatGroq(
        api_key=settings.GROQ_API_KEY,
        model="mixtral-8x7b-32768"
    )
    # Simple invoke to check auth
    response = llm.invoke("Hello")
    print("SUCCESS: API Key is valid.")
    print(f"Response: {response.content}")
except Exception as e:
    print(f"ERROR: {e}")
    sys.exit(1)
