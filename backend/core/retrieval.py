from typing import List, Dict, Any
from rank_bm25 import BM25Okapi
import numpy as np

class HybridRetriever:
    """
    Combines semantic vector search with traditional keyword search (BM25)
    using Reciprocal Rank Fusion (RRF).
    """
    def __init__(self, vector_db_client=None):
        self.vector_db = vector_db_client
        self.bm25 = None
        self.corpus = []

    def fit_bm25(self, documents: List[str]):
        """
        Initializes BM25 with a corpus of documents.
        """
        self.corpus = documents
        tokenized_corpus = [doc.lower().split() for doc in documents]
        self.bm25 = BM25Okapi(tokenized_corpus)

    def search_bm25(self, query: str, top_k: int = 10) -> List[Dict[str, Any]]:
        """
        Performs keyword search using BM25.
        """
        if not self.bm25:
            return []
        
        tokenized_query = query.lower().split()
        scores = self.bm25.get_scores(tokenized_query)
        top_indices = np.argsort(scores)[-top_k:][::-1]
        
        results = []
        for idx in top_indices:
            results.append({
                "id": str(idx),
                "content": self.corpus[idx],
                "score": float(scores[idx]),
                "type": "keyword"
            })
        return results

    def search_vector(self, query: str, top_k: int = 10) -> List[Dict[str, Any]]:
        """
        Placeholder for vector search (Pinecone/Qdrant/etc.)
        """
        # In a real implementation, this would call the vector DB
        return []

    def reciprocal_rank_fusion(self, results_list: List[List[Dict[str, Any]]], k: int = 60) -> List[Dict[str, Any]]:
        """
        Merges results from different search methods using RRF.
        RRF(d) = sum(1 / (k + rank(d, r)))
        """
        fused_scores = {}
        for results in results_list:
            for rank, result in enumerate(results):
                doc_id = result["id"]
                if doc_id not in fused_scores:
                    fused_scores[doc_id] = {"score": 0.0, "data": result}
                fused_scores[doc_id]["score"] += 1.0 / (k + rank + 1)

        # Sort by fused score
        sorted_results = sorted(fused_scores.values(), key=lambda x: x["score"], reverse=True)
        return [res["data"] for res in sorted_results]

    def hybrid_search(self, query: str, top_k: int = 10) -> List[Dict[str, Any]]:
        """
        Executes hybrid search and merges results.
        """
        bm25_results = self.search_bm25(query, top_k=50)
        vector_results = self.search_vector(query, top_k=50)
        
        fused_results = self.reciprocal_rank_fusion([bm25_results, vector_results])
        return fused_results[:top_k]
