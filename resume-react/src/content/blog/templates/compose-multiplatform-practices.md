---
title: "Building High-Cohesion Cross-Platform Apps: Compose Multiplatform Architecture in Practice"
summary: "Sharing hands-on experience applying MVVM, dependency injection (DI), and multi-module decomposition in a Compose Multiplatform project, achieving up to 70% code reuse across platforms."
date: "2025-11-20"
category: architecture
tags:
  - Kotlin
  - Compose
  - KMP
  - Architecture
---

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
```kotlin
interface FileParser {
    suspend fun parse(bytes: ByteArray): ParsedStructure
}
```

### 2) Shared Business (ViewModel & Repositories)
Handles state transitions and dependency injection. We use Coroutines and Flow here for async parsing streams.
```kotlin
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
```

### 3) Shared UI (Compose Views)
Declarative UI bound to state exposed by the ViewModel.
```kotlin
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
```

---

## 3. Performance Tuning: Solving Cross-Platform Recomposition Bottlenecks
When rendering large tree-structured nodes with declarative UI, unnecessary recompositions can easily occur. We applied the following optimizations:
1. **Mark with `@Stable` and `@Immutable`:** Explicitly tell the Compose compiler that data structures will not change, skipping invalid redraws.
2. **Lazy Loading (LazyColumn) with Key Binding:** Ensures tree node lists reuse components during scrolling without redundant memory allocation.

Through this design, we shared 70% of the code across platforms while achieving smooth 60 FPS rendering on both Android and Windows desktop.
