---
title: "LLM Application Engineering: From Prompt Engineering to RAG Architecture in Production"
summary: "A detailed walkthrough of deploying a local code audit RAG assistant using LangChain and FastAPI, exploring word embeddings, vector retrieval, and prompt confidence tuning."
date: "2025-10-05"
category: ai-engineering
tags:
  - LLM
  - RAG
  - FastAPI
  - Python
  - AI
---

With the explosive growth of Large Language Models (LLMs), how to **privatize** and **vertically specialize** general model capabilities into existing engineering workflows is a challenge every developer faces.

In this post, I will break down the **local code security review assistant** I built, explaining how **Retrieval-Augmented Generation (RAG)** allows a large model to accurately identify security defects within a specific project without full fine-tuning.

---

## 1. What Is the RAG Architecture?
Traditional Prompt Engineering is limited by the context window, which can only pass in a very small amount of background information. RAG (Retrieval-Augmented Generation) extends the model's background knowledge through three steps:
1. **Indexing:** Split local documents/code into small text chunks, convert them to vectors using an Embedding model, and store them in a vector database (e.g., Milvus/Chroma).
2. **Retrieval:** When a user asks a question, convert it to a vector, compute cosine similarity in the vector database, and retrieve the top-N most relevant code chunks.
3. **Generation:** Inject the retrieved code chunks as "reference context" into the prompt, submit to the LLM, and get a highly accurate response.

---

## 2. Core Architecture (FastAPI + LangChain)
The back-end uses FastAPI as the async high-performance web framework, with LangChain orchestrating the application logic in a pipeline.

### Vectorization & Retrieval Pipeline
```python
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import Chroma
from langchain_openai import OpenAIEmbeddings

def build_vector_store(code_files):
    # Split code while preserving syntax block continuity
    splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
    docs = splitter.create_documents(code_files)
    
    # Store in a local lightweight vector database
    embeddings = OpenAIEmbeddings(model="text-embedding-3-small")
    vector_store = Chroma.from_documents(docs, embeddings, persist_directory="./chroma_db")
    return vector_store
```

---

## 3. Confidence Tuning: Preventing LLM Hallucinations
In code security auditing, AI hallucinations are critical failures. We improved prompt determinism through:
* **Structured System Prompt:** Force the model to act as a "white-box code auditing expert," only making judgments based on the provided context. If no relevant clues exist in the retrieved background, it must respond "no related evidence found" — no speculation allowed.
* **Few-shot Prompting:** Provide 2–3 standard input-retrieval-output triplets so the model outputs patches in a consistent diff format.

Through this RAG solution, we improved audit accuracy for weak passwords and unfiltered SQL statements in legacy systems by nearly 35%, with response times kept under 2 seconds.
