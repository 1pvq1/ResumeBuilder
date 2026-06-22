import type { BlogSeedPost } from "../../features/blog/domain/blogPost";

export const seedBlogPosts: readonly BlogSeedPost[] = [
  {
    id: "compose-multiplatform-practices",
    slug: "compose-multiplatform-practices",
    categoryId: "architecture",
    title: "Building High-Cohesion Cross-Platform Apps: Compose Multiplatform Architecture in Practice",
    summary: "Sharing hands-on experience applying MVVM, dependency injection (DI), and multi-module decomposition in a Compose Multiplatform project, achieving up to 70% code reuse across platforms.",
    date: "2025-11-20",
    tags: ["Kotlin", "Compose", "KMP", "Architecture"],
    readingTime: "8 min read",
    content: `# Building High-Cohesion Cross-Platform Apps: Compose Multiplatform Architecture in Practice

In cross-platform mobile and desktop development, **Compose Multiplatform (KMP)** is rapidly becoming the go-to choice for modern declarative UI. It allows us to share 100% of UI rendering and business logic across Android, iOS, Windows, macOS, and the web.

This article draws from my hands-on experience developing a **file structure parsing tool**, detailing how to achieve core logic decoupling through **Clean Architecture + MVVM** in Compose Multiplatform.

---

## 1. Why Choose KMP?
Traditional cross-platform solutions like React Native or Flutter have trade-offs:
* React Native is still limited by the JS Bridge, which is insufficient for CPU-intensive tasks like high-frequency or large-file parsing.
* Flutter brings its own rendering engine, but its native platform communication APIs are cumbersome, and the learning curve for Kotlin/Java developers is steep.

KMP lets us share pure Kotlin logic without sacrificing native interoperability.

---

## 2. Modularization and Three-Layer Architecture

In the project, we split the business logic into three core modules:

### 1) Core Domain (Pure Kotlin)
Contains data entities and business contracts. No platform-specific code or UI dependencies.
\`\`\`kotlin
interface FileParser {
    suspend fun parse(bytes: ByteArray): ParsedStructure
}
\`\`\`

### 2) Shared Business (ViewModel & Repositories)
Handles state transitions and dependency injection. We use Coroutines and Flow here for async parsing streams.
\`\`\`kotlin
class FileAnalyzerViewModel(
    private val parser: FileParser
) : ViewModel() {
    private val _uiState = MutableStateFlow<FileUiState>(FileUiState.Idle)
    val uiState = _uiState.asStateFlow()

    fun analyzeFile(bytes: ByteArray) {
        viewModelScope.launch {
            _uiState.value = FileUiState.Loading
            try {
                val result = parser.parse(bytes)
                _uiState.value = FileUiState.Success(result)
            } catch (e: Exception) {
                _uiState.value = FileUiState.Error(e.message ?: "Unknown error")
            }
        }
    }
}
\`\`\`

### 3) Shared UI (Compose Views)
Declarative UI bound to state exposed by the ViewModel.
\`\`\`kotlin
@Composable
fun AnalyzerScreen(viewModel: FileAnalyzerViewModel) {
    val state by viewModel.uiState.collectAsState()
    
    Box(modifier = Modifier.fillMaxSize()) {
        when (val s = state) {
            is FileUiState.Loading -> CircularProgressIndicator()
            is FileUiState.Success -> FileStructureTree(s.result)
            is FileUiState.Error -> ErrorText(s.message)
            else -> UploadButton()
        }
    }
}
\`\`\`

---

## 3. Performance Tuning: Solving Cross-Platform Recomposition Bottlenecks
When rendering large tree-structured nodes with declarative UI, unnecessary recompositions can easily occur. We applied the following optimizations:
1. **Mark with \`@Stable\` and \`@Immutable\`:** Explicitly tell the Compose compiler that data structures will not change, skipping invalid redraws.
2. **Lazy Loading (LazyColumn) with Key Binding:** Ensures tree node lists reuse components during scrolling without redundant memory allocation.

Through this design, we shared 70% of the code across platforms while achieving smooth 60 FPS rendering on both Android and Windows desktop.
`
  },
  {
    id: "rag-ai-engineering",
    slug: "rag-ai-engineering",
    categoryId: "ai-engineering",
    title: "LLM Application Engineering: From Prompt Engineering to RAG Architecture in Production",
    summary: "A detailed walkthrough of deploying a local code audit RAG assistant using LangChain and FastAPI, exploring word embeddings, vector retrieval, and prompt confidence tuning.",
    date: "2025-10-05",
    tags: ["LLM", "RAG", "FastAPI", "Python", "AI"],
    readingTime: "12 min read",
    content: `# LLM Application Engineering: From Prompt Engineering to RAG Architecture in Production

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
\`\`\`python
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
\`\`\`

---

## 3. Confidence Tuning: Preventing LLM Hallucinations
In code security auditing, AI hallucinations are critical failures. We improved prompt determinism through:
* **Structured System Prompt:** Force the model to act as a "white-box code auditing expert," only making judgments based on the provided context. If no relevant clues exist in the retrieved background, it must respond "no related evidence found" — no speculation allowed.
* **Few-shot Prompting:** Provide 2–3 standard input-retrieval-output triplets so the model outputs patches in a consistent diff format.

Through this RAG solution, we improved audit accuracy for weak passwords and unfiltered SQL statements in legacy systems by nearly 35%, with response times kept under 2 seconds.
`
  },
  {
    id: "pentest-lateral-movement",
    slug: "pentest-lateral-movement",
    categoryId: "security",
    title: "Penetration Testing in Practice: Intranet Lateral Movement & Automated Exploit Analysis",
    summary: "An overview of common attack techniques in internal network penetration testing, including credential harvesting, lateral movement methods, and how to build custom batch scanning tools integrated with MSF RPC.",
    date: "2024-08-15",
    tags: ["Penetration Testing", "Intranet Security", "Metasploit", "Script Development"],
    readingTime: "10 min read",
    content: `# Penetration Testing in Practice: Intranet Lateral Movement & Automated Exploit Analysis

After breaching the target perimeter, the core goals of penetration testing are typically **Lateral Movement** and **Privilege Escalation**. Through these techniques, testers can expand their foothold and ultimately help enterprise administrators identify blind spots in their core data asset defenses.

This article is based on my security auditing experience from a company internship, explaining how automation scripts can shorten testing paths.

---

## 1. Common Intranet Lateral Movement Strategies
Internal networks often harbor unpatched systems, weak passwords, and shared credentials. Once control of an internal host is established, the following techniques can spread to neighboring machines:

### 1) Credential Harvesting
* **Memory Dumping:** Use tools like Mimikatz to dump plaintext passwords or NTLM hashes from the LSASS process.
* **Pass-the-Hash:** Without needing plaintext passwords, use the stolen NTLM hash to authenticate laterally via SMB/WMI.

### 2) Remote Code Execution
* **WMI/PsExec:** After obtaining high-privilege credentials, remotely run payloads or configuration scripts via Windows Management Instrumentation or PsExec.

---

## 2. Challenge: How to Automate Large-Scale Intranet Reconnaissance?
In large enterprise networks, manual asset enumeration is extremely tedious. For this purpose, we developed an **MSF RPC + Nuclei integrated scanning script**.

By connecting to Metasploit's REST/RPC service, we can control console module execution with Go/Python. Here is the core interaction logic:

\`\`\`python
import msgpack
import requests

class MsfRpcClient:
    def __init__(self, host, port, password):
        self.url = f"http://{host}:{port}/api/"
        # Login to obtain the auth token
        resp = requests.post(self.url, data=msgpack.packb(["auth.login", password]))
        self.token = msgpack.unpackb(resp.content)[b"token"]

    def run_module(self, module_type, module_name, options):
        payload = ["module.execute", self.token.decode(), module_type, module_name, options]
        requests.post(self.url, data=msgpack.packb(payload))
\`\`\`

---

## 3. Security Defense Recommendations
To counter lateral movement, the best defensive measures for enterprises are:
1. **Credential Isolation:** Enforce LAPS (Local Administrator Password Solution) to ensure each host has a completely random, unique Local Admin password.
2. **Network Micro-Segmentation:** All cross-department/cross-datacenter traffic must pass through a gateway; strictly limit SMB (445), RDP (3389), and WMI (135) port access across network segments.
3. **Host Hardening:** Disable unnecessary services; enable Windows Defender Credential Guard to prevent in-memory plaintext password extraction.
`
  }
];
