from langchain_groq import ChatGroq
import os
from dotenv import load_dotenv

load_dotenv()

def get_llm(model_name: str = "llama-3.3-70b-versatile", temperature: float = 0):
    """
    Returns a Groq LLM instance.
    """
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        raise ValueError("GROQ_API_KEY not found in environment variables")
    
    return ChatGroq(
        api_key=api_key,
        model_name=model_name,
        temperature=temperature
    )
