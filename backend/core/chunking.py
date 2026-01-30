import re
from typing import List, Dict
import tiktoken

class ContextualChunker:
    """
    Implements Contextual Chunking: Prepending chunk headers with document titles 
    and summaries to prevent 'lost context' during retrieval.
    """
    def __init__(self, model_name: str = "gpt-3.5-turbo"):
        self.tokenizer = tiktoken.encoding_for_model(model_name)

    def chunk_text(self, text: str, chunk_size: int = 512, chunk_overlap: int = 50) -> List[str]:
        """
        Simple overlapping chunking logic for now.
        """
        words = text.split()
        chunks = []
        for i in range(0, len(words), chunk_size - chunk_overlap):
            chunk = " ".join(words[i:i + chunk_size])
            chunks.append(chunk)
        return chunks

    def add_context_to_chunks(self, chunks: List[str], doc_title: str, doc_summary: str) -> List[str]:
        """
        Prepends context to each chunk.
        """
        contextual_chunks = []
        for chunk in chunks:
            header = f"DOCUMENT: {doc_title}\nSUMMARY: {doc_summary}\n\n"
            contextual_chunks.append(header + chunk)
        return contextual_chunks

class SmallToBigRetriever:
    """
    Small-to-Big Retrieval: Indexing small sentences for better matching but 
    retrieving the entire parent paragraph.
    """
    def prepare_index_data(self, text: str) -> List[Dict]:
        """
        Splits text into paragraphs (the 'big' context) and sentences (the 'small' index).
        """
        paragraphs = text.split('\n\n')
        index_data = []
        for i, para in enumerate(paragraphs):
            sentences = re.split(r'(?<=[.!?]) +', para)
            for sentence in sentences:
                if len(sentence.strip()) > 10:
                    index_data.append({
                        "small_chunk": sentence.strip(),
                        "big_context": para.strip(),
                        "para_index": i
                    })
        return index_data
