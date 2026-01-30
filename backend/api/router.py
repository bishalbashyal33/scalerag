from fastapi import APIRouter, UploadFile, File, HTTPException
from pydantic import BaseModel
from backend.core.agents import get_rag_graph
from backend.core.store import doc_store
from backend.core.chunking import ContextualChunker
import pypdf
import io

router = APIRouter()

class QueryRequest(BaseModel):
    question: str

@router.post("/query")
async def query_rag(request: QueryRequest):
    graph = get_rag_graph()
    initial_state = {
        "messages": [{"role": "user", "content": request.question}],
        "plan": [],
        "retrieved_docs": [],
        "current_step": 0,
        "final_answer": ""
    }
    
    try:
        # For simplicity, we run the graph synchronously here. 
        # In a real app, you'd use an async stream or background task.
        result = await graph.ainvoke(initial_state)
        return {
            "answer": result["final_answer"],
            "plan": result["plan"],
            "sources": result["retrieved_docs"]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")
    
    try:
        content = await file.read()
        pdf_reader = pypdf.PdfReader(io.BytesIO(content))
        text = ""
        for page in pdf_reader.pages:
            text += page.extract_text() + "\n"
        
        if not text.strip():
            raise HTTPException(status_code=400, detail="Could not extract text from PDF.")

        chunker = ContextualChunker()
        chunks = chunker.chunk_text(text)
        
        # In a real app, we'd generate a summary/title here for contextual chunking.
        # For now, we use the filename as context.
        contextual_chunks = chunker.add_context_to_chunks(chunks, doc_title=file.filename, doc_summary="Uploaded document")
        
        doc_store.add_documents(contextual_chunks)
        
        return {"filename": file.filename, "status": "processed", "chunks": len(contextual_chunks)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing PDF: {str(e)}")
