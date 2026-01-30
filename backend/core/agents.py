from typing import List, Dict, TypedDict, Annotated
from langgraph.graph import StateGraph, END
from langchain_core.messages import BaseMessage, HumanMessage, AIMessage
from backend.services.llm import get_llm
from backend.core.store import doc_store
import operator

class AgentState(TypedDict):
    messages: Annotated[List[BaseMessage], operator.add]
    plan: List[str]
    retrieved_docs: List[str]
    current_step: int
    final_answer: str

def planner_node(state: AgentState):
    """
    Breaks down complex queries into sub-questions.
    """
    llm = get_llm()
    msg = state["messages"][-1]
    last_message = msg.content if hasattr(msg, "content") else msg.get("content", str(msg))
    prompt = f"Break down the following query into a list of 1-3 sub-questions: {last_message}. Return only the list of questions, one per line."
    response = llm.invoke([HumanMessage(content=prompt)])
    # Handle cases where response might be a dict or message object
    content = response.content if hasattr(response, "content") else response.get("content", str(response))
    plan = content.strip().split("\n")
    return {"plan": plan, "current_step": 0}

def worker_node(state: AgentState):
    """
    Handles a single sub-question from the plan.
    """
    llm = get_llm()
    sub_q = state["plan"][state["current_step"]]
    
    # Retrieve real documents from the store
    retrieved = doc_store.search(sub_q, top_k=3)
    
    if not retrieved:
        retrieved = ["No relevant information found in the uploaded documents."]
    
    prompt = f"Answer the sub-question based on the retrieved info: {sub_q}\nInfo: {retrieved}"
    response = llm.invoke([HumanMessage(content=prompt)])
    content = response.content if hasattr(response, "content") else response.get("content", str(response))
    
    return {
        "messages": [AIMessage(content=content)],
        "retrieved_docs": state["retrieved_docs"] + retrieved,
        "current_step": state["current_step"] + 1
    }

def router(state: AgentState):
    """
    Decides whether to continue working or finish.
    """
    if state["current_step"] >= len(state["plan"]):
        return "summarizer"
    return "worker"

def summarizer_node(state: AgentState):
    """
    Finalizes the answer based on all retrieved info.
    """
    llm = get_llm()
    original_msg = state["messages"][0]
    original_q = original_msg.content if hasattr(original_msg, "content") else original_msg.get("content", str(original_msg))
    all_info = "\n".join(state["retrieved_docs"])
    
    prompt = f"Answer the original question using the gathered information.\nQuestion: {original_q}\nInfo: {all_info}"
    response = llm.invoke([HumanMessage(content=prompt)])
    content = response.content if hasattr(response, "content") else response.get("content", str(response))
    
    return {"final_answer": content}

def get_rag_graph():
    """
    Creates the LangGraph workflow.
    """
    workflow = StateGraph(AgentState)
    
    workflow.add_node("planner", planner_node)
    workflow.add_node("worker", worker_node)
    workflow.add_node("summarizer", summarizer_node)
    
    workflow.set_entry_point("planner")
    workflow.add_edge("planner", "worker")
    workflow.add_conditional_edges("worker", router, {"worker": "worker", "summarizer": "summarizer"})
    workflow.add_edge("summarizer", END)
    
    return workflow.compile()
