from typing import List, Dict, Any
from backend.core.retrieval import HybridRetriever

class DocumentStore:
    """
    A simple in-memory store for document chunks and retrieval logic.
    """
    def __init__(self):
        self.chunks: List[str] = []
        self.retriever = HybridRetriever()

    def add_documents(self, new_chunks: List[str]):
        """
        Adds new chunks to the store and re-fits the BM25 index.
        """
        self.chunks.extend(new_chunks)
        if self.chunks:
            self.retriever.fit_bm25(self.chunks)

    def search(self, query: str, top_k: int = 5) -> List[str]:
        """
        Performs hybrid search and returns only the content of the results.
        """
        results = self.retriever.hybrid_search(query, top_k=top_k)
        return [res["content"] for res in results]

# Singleton instance for the app
doc_store = DocumentStore()
