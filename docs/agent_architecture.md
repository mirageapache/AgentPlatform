# AgentOS：個人 AI Agent 平台架構與開發規劃

> **版本：** v0.1 規劃稿\
> **定位：** Local-first、Hybrid AI、Extensible Agent Framework\
> **目標平台：** Apple Silicon Mac（M4 Pro、24GB Unified Memory）\
> **前端：** Vue 3 + Vite\
> **後端：** Python + FastAPI\
> **初期自主程度：** 半自主（重要操作需人工核准）\
> **長期目標：** 在明確權限與沙盒限制下達成高度自主執行

------------------------------------------------------------------------

## 1. 專案願景與定位

AgentOS 是一個以個人使用為核心、可持續擴充的 AI Agent
平台。平台同時承擔兩種角色：

1.  **Personal AI
    Assistant**：管理個人對話、偏好、記憶與知識，協助日常規劃、技術研究、程式開發及資料整理。
2.  **Agent Development Framework**：提供模型介面、Agent
    Runtime、工具註冊、Workflow、記憶及權限管理，讓使用者可以建立不同用途的
    Agent。

兩者不應該是兩套獨立系統。個人助理應該是建立在共用 Agent Framework
上的第一個應用。

### 核心設計原則

-   **Local-first**：個人資料、記憶、知識庫與主要 Agent
    執行流程預設留在本機。
-   **Hybrid-capable**：需要時可透過統一介面使用雲端模型，但必須先經過資料分類及政策檢查。
-   **Model-agnostic**：Agent 不直接依賴 Ollama、MLX 或特定雲端供應商。
-   **Modular**：模型、Agent、工具、記憶、知識庫及 Workflow 解耦。
-   **Portable**：Agent 指令與設定優先使用 Markdown、YAML、JSON
    等可攜格式。
-   **Observable**：每個任務都能追蹤狀態、模型呼叫、工具執行及錯誤。
-   **Secure by
    default**：工具採最小權限；有副作用或高風險的操作必須經政策檢查。
-   **Progressive
    autonomy**：先半自主，待權限、沙盒、測試與監控成熟後，再逐步提高自主程度。

------------------------------------------------------------------------

## 2. 系統高階架構

平台分為五個 Layer：

``` text
┌──────────────────────────────────────────────────────────┐
│  01. Presentation Layer                                  │
│  Vue 3 + Vite                                            │
│  Chat Workspace | Agent Studio | Knowledge Center       │
│  Models & Tools | Tasks & Logs | Settings                │
└───────────────────────────┬──────────────────────────────┘
                            │ REST API / SSE
┌───────────────────────────▼──────────────────────────────┐
│  02. Application Layer                                   │
│  FastAPI | API Gateway | Agent Manager                   │
│  Task Manager | Policy Engine | Configuration            │
└───────────────────────────┬──────────────────────────────┘
                            │
┌───────────────────────────▼──────────────────────────────┐
│  03. Agent Runtime Layer                                 │
│  Agent Executor | Workflow Engine | Tool Registry        │
│  Memory Manager | Knowledge Retrieval | Checkpoint       │
│  LangGraph + 自訂 Domain Abstraction                     │
└───────────────────────┬──────────────────────────────────┘
                        │
          ┌─────────────┴──────────────┐
┌─────────▼──────────────┐  ┌──────────▼───────────────────┐
│ 04A. Model Services    │  │ 04B. Data & Integration      │
│ Ollama                 │  │ PostgreSQL                   │
│ Cloud LLM Providers    │  │ pgvector / Qdrant (optional) │
│ Embedding Models       │  │ Markdown / Local Files / Git │
│ Reranker (later)       │  │ MCP Servers                  │
└─────────┬──────────────┘  └──────────┬───────────────────┘
          └─────────────┬──────────────┘
┌───────────────────────▼──────────────────────────────────┐
│  05. Infrastructure                                      │
│  macOS | Apple Silicon M4 Pro | 24GB Unified Memory      │
│  Native Model Runtime | Docker Compose | Local Storage   │
└──────────────────────────────────────────────────────────┘
```

### Layer 職責

  Layer            主要責任
  ---------------- ---------------------------------------------
  Presentation     使用者操作、對話、狀態呈現及管理介面
  Application      API、資源管理、任務生命週期、認證與政策入口
  Agent Runtime    Agent 執行、工作流程、工具呼叫、記憶及檢索
  Services         本機／雲端模型、資料庫、知識庫與外部整合
  Infrastructure   macOS、容器、網路、檔案及硬體資源

**架構原則：** Agent Runtime 不應直接依賴特定模型 SDK；模型存取必須經過
Model Gateway。工具執行也必須經過 Tool Registry 與 Policy Engine。

------------------------------------------------------------------------

## 3. 開發環境與硬體策略

### 3.1 已確認環境

  項目             選擇
  ---------------- --------------------------------------------
  Mac 晶片         Apple M4 Pro
  Unified Memory   24GB
  作業系統         macOS
  前端             Vue 3 + Vite + TypeScript
  後端             Python + FastAPI
  本機模型         Ollama（MVP 首選）
  資料庫           PostgreSQL
  向量檢索         MVP 可先使用 pgvector；需要時再導入 Qdrant
  容器             Docker Compose
  Agent Workflow   LangGraph
  套件管理         pnpm（前端）、uv（Python）

### 3.2 24GB Unified Memory 的資源考量

24GB Unified Memory 需要由
macOS、模型推論、資料服務及開發工具共同使用，因此不應將全部記憶體視為模型可用容量。

建議原則：

-   初期只維持一個主要本機 LLM 常駐或按需載入。
-   Embedding 與 Reranker 不必一開始就同時常駐。
-   避免同時載入多個大型模型。
-   PostgreSQL、向量資料庫及其他服務採輕量配置。
-   依實際模型量化方式、Context Length、KV Cache 及系統壓力進行測試。
-   不應只依模型參數量判斷效能；需實測載入記憶體、首 Token
    延遲及生成速度。

### 3.3 推論引擎策略

  引擎             定位                                   導入階段
  ---------------- -------------------------------------- --------------
  Ollama           本機模型管理及 API                     MVP
  MLX              Apple Silicon 原生機器學習與效能研究   第二階段評估
  llama.cpp        GGUF、量化及推論控制                   有明確需求時
  Cloud Provider   本機模型能力不足時的選配               MVP 後期／P1

**決策：** MVP 先整合 Ollama，不同推論引擎透過 Provider Adapter
擴充，不同時導入多套推論服務。

### 3.4 模型角色

平台應區分不同模型能力，而不是假設單一模型適合所有工作。

  Role              用途
  ----------------- --------------------------
  Main LLM          一般對話、指令遵循與推理
  Coding LLM        程式碼生成、理解及除錯
  Embedding Model   文件向量化與語意檢索
  Reranker          對候選檢索結果重新排序

初期 Main LLM 與 Coding LLM 可以共用同一模型，以降低 24GB
記憶體負擔。模型選擇應依實際硬體測試，不在架構階段固定特定模型名稱。

------------------------------------------------------------------------

## 4. Hybrid Model Gateway

### 4.1 設計目的

所有 Agent 透過 Model Gateway 呼叫模型，不直接連接 Ollama 或雲端
API。Gateway 負責：

-   Provider 註冊與管理。
-   統一 Chat、Streaming、Embedding 介面。
-   模型能力描述（Capability Registry）。
-   模型健康檢查。
-   模型路由與備援策略。
-   Token、延遲及錯誤紀錄。
-   雲端資料使用政策。

### 4.2 Provider 抽象介面

``` python
from abc import ABC, abstractmethod
from typing import AsyncIterator

class ModelProvider(ABC):
    @abstractmethod
    async def chat(self, messages, config):
        ...

    @abstractmethod
    async def stream(
        self, messages, config
    ) -> AsyncIterator[dict]:
        ...

    @abstractmethod
    async def embeddings(self, texts: list[str]):
        ...

    @abstractmethod
    async def health_check(self) -> dict:
        ...
```

實際實作需再定義統一的 Request、Response、Usage、Error 與 Tool Call
Schema。

### 4.3 Capability Registry

模型能力不能只靠模型名稱推測，應保存並驗證能力：

``` yaml
model:
  id: local-main
  provider: ollama
  model_name: "<configured-model-name>"
  capabilities:
    chat: true
    streaming: true
    tool_calling: "verified"
    structured_output: "verified"
    vision: false
  context_window: null
```

能力值應區分 `true`、`false`、`unknown`
或驗證狀態，並透過實際測試確認。不同模型對 Tool Calling、JSON
輸出及長上下文的支援程度可能不同。

### 4.4 Model Routing Policy

``` text
Agent Request
     |
     v
Model Gateway
     |
     v
Task Classification
     |
     +-- Sensitive / Personal Data --> Local LLM
     |
     +-- General Task ---------------> Local LLM
     |
     +-- Complex Task --------------> Check Cloud Policy
                                      |
                                      +-- Approved --> Cloud LLM
                                      |
                                      +-- Not Allowed --> Local LLM
```

預設路由：

  任務           預設策略
  -------------- -------------------------------
  一般對話       Local
  個人記憶查詢   Local
  私人文件分析   Local
  程式碼分析     Local；使用者可明確選擇 Cloud
  公開資料研究   Local 或經授權的 Cloud
  敏感資料       禁止送往 Cloud

即使允許使用雲端模型，也只能傳送完成任務所需的最少資料。API Key 應存放於
macOS Keychain 或受保護的本機 Secret Store，不得寫入 Agent YAML、Git
或前端程式碼。

------------------------------------------------------------------------

## 5. 部署架構

### 5.1 Local-first 部署拓樸

``` text
Browser
  |
  | localhost
  v
Vue 3 + Vite
  |
  | REST / SSE
  v
FastAPI
  |
  +-- Agent Manager
  +-- Agent Runtime
  +-- Model Gateway
  +-- Tool Registry
  +-- Memory Manager
  +-- Policy Engine
  |
  +--------------------+----------------------+
  |                    |                      |
  v                    v                      v
Ollama              PostgreSQL             Local Files
Native macOS        Docker                 Markdown / Git
  |                    |
  |                    +-- pgvector (initial option)
  |
  +---- Optional Cloud LLM API
        (only via Model Gateway and policy checks)
```

### 5.2 服務部署方式

  服務         部署方式                   原因
  ------------ -------------------------- ---------------------------------
  Ollama       macOS 原生安裝             直接使用 Apple Silicon 推論能力
  FastAPI      初期本機 Python 虛擬環境   開發除錯方便
  Vue + Vite   本機 Node.js               前端開發伺服器
  PostgreSQL   Docker Compose             資料服務容易管理
  pgvector     PostgreSQL Extension       MVP 減少獨立服務
  Qdrant       Docker，後續選配           向量檢索需求擴大再加入
  Redis        後續選配                   有背景任務／佇列需求再加入

### 5.3 Docker Compose 範例

以下為初期資料服務示意。正式使用時應固定 Image
版本、設定備份及健康檢查，並將密碼放入 `.env`。

``` yaml
services:
  postgres:
    image: pgvector/pgvector:pg17
    container_name: agent-postgres
    restart: unless-stopped
    environment:
      POSTGRES_DB: agent_platform
      POSTGRES_USER: agent
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
    ports:
      - "127.0.0.1:5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U agent -d agent_platform"]
      interval: 10s
      timeout: 5s
      retries: 5

volumes:
  postgres_data:
```

若未來導入 Qdrant，再新增獨立服務。MVP
不必為了預留架構而先增加不必要的維運負擔。

### 5.4 網路與遠端存取

-   開發期間服務只綁定 localhost。
-   不直接將 Ollama、PostgreSQL 或向量資料庫暴露至公網。
-   未來跨裝置存取可評估 Tailscale 或 WireGuard。
-   遠端流量必須經過 API Gateway，並具備認證、授權及加密。
-   MCP Server 與工具執行環境也應限制網路及檔案存取範圍。

------------------------------------------------------------------------

## 6. 核心模組設計

### 6.1 Agent Manager

每個 Agent 是獨立設定單位，包含：

  欄位                說明
  ------------------- --------------------
  agent_id            唯一識別碼
  name                Agent 名稱
  description         功能描述
  system_prompt       角色與行為指令
  model_config        預設模型及路由策略
  tools               可使用的工具
  memory_config       記憶設定
  knowledge_sources   可存取知識來源
  execution_policy    執行權限
  max_iterations      最大執行步數
  version             設定版本

建議 Agent 設定使用 YAML，角色指令及補充文件使用
Markdown，執行狀態則保存於資料庫。

範例：

``` yaml
id: personal-assistant
name: Personal Assistant

description: >
  A personal AI assistant for daily tasks.

instructions:
  path: agent_configs/personal_assistant/SOUL.md

model:
  provider: ollama
  model_id: local-main

memory:
  enabled: true
  short_term: true
  long_term: true

tools:
  - filesystem.read
  - knowledge.search
  - task.create

execution:
  max_iterations: 8
  approval_required:
    - filesystem.write
    - shell.execute
```

### 6.2 Agent Runtime

建議採用 LangGraph 作為 MVP Workflow Engine，但不要讓 LangGraph
成為整個平台唯一的 Domain Layer。

平台自行定義：

-   Agent Domain Model
-   Model Provider Interface
-   Tool Interface
-   Task / Execution State
-   Policy Interface
-   Memory Interface

LangGraph 主要負責有狀態的工作流程、Checkpoint、Streaming 與
Human-in-the-loop。

建議執行流程：

``` text
User Request
    |
    v
Task Analyzer
    |
    v
Plan / Select Next Step
    |
    v
Tool Selection
    |
    v
Policy Validation
    |
    +-- Denied ----------------------> Return Safe Error
    |
    +-- Approval Required ----------> Wait for Human
    |                                  |
    |                                  v
    |                              Approved?
    |                                  |
    |                         +--------+--------+
    |                         |                 |
    |                        Yes                No
    |                         |                 |
    +-------------------------+                 v
    |                                      Stop / Revise
    v
Execute Tool
    |
    v
Observe Result
    |
    v
Task Complete?
    |
    +-- No --> Continue within iteration limit
    |
    +-- Yes --> Final Response + Execution Trace
```

### 6.3 Tool Registry

工具分為兩類：

**Native Tools** - Filesystem - Git - Knowledge Search - Database
Query - Task Management

**MCP Tools** - 透過 MCP Client 連接外部 MCP Server。 - 保存 Server
設定、工具 Schema、連線狀態與授權範圍。 - MCP 工具仍須經過平台 Policy
Engine，不可因為使用 MCP 就跳過權限檢查。

每個工具應具備： - 唯一名稱與版本。 - Input / Output Schema。 -
權限需求。 - 執行逾時限制。 - 錯誤格式。 - 執行紀錄。 - 是否具有副作用。

### 6.4 Memory Manager

Memory 與 Knowledge 必須分開：

-   **Memory**：Agent
    從互動及任務中保留的使用者偏好、重要事實及過往經驗。
-   **Knowledge**：使用者提供或匯入、可被檢索的文件與資料。

Memory 分層：

  類型         內容                       儲存
  ------------ -------------------------- ---------------------------
  Short-term   當前對話與任務狀態         PostgreSQL / Checkpointer
  Long-term    偏好、重要事實、穩定資訊   Markdown / PostgreSQL
  Episodic     過去任務及執行摘要         PostgreSQL

建議記憶寫入流程：

``` text
Interaction / Task Result
        |
        v
Memory Candidate
        |
        v
Relevance & Confidence Evaluation
        |
        v
Optional Human Review
        |
        v
Memory Store
        |
        v
Future Retrieval
```

不要將每一段對話自動完整寫入長期記憶。應有重要性、時效性、可信度及重複資訊判斷，並允許使用者檢視與修正。

LangGraph Checkpointer 用於保存執行中的 Thread State；平台長期記憶由
Memory Store 管理，兩者用途不同。

### 6.5 Knowledge Base

建議逐步導入：

1.  Markdown / PDF / DOCX 等原始文件管理。
2.  文件解析、清理及切片。
3.  Embedding。
4.  向量檢索。
5.  關鍵字與向量 Hybrid Search。
6.  Reranker。
7.  有需要時再研究 GraphRAG / Knowledge Graph。

MVP 可先採 PostgreSQL + pgvector。文件量或檢索需求增加後，再評估
Qdrant。

------------------------------------------------------------------------

## 7. 權限、安全與自主程度分階段規劃

長期目標是高度自主，但不應在 MVP 一開始就授予 Agent 廣泛權限。

### 7.1 Phase A：半自主（MVP 預設）

Agent
可以自行分析、規劃及執行低風險、唯讀任務。涉及寫入、刪除、Shell、外部傳送資料等操作，必須先經過政策檢查，必要時由使用者核准。

  操作                     初期政策
  ------------------------ ----------------------------
  讀取授權目錄             允許
  搜尋知識庫               允許
  Git Status / Diff        允許
  建立任務草稿             允許
  寫入檔案                 指定目錄，需核准
  Git Commit / Push        需核准
  刪除檔案                 需核准
  Shell Command            限制命令與隔離環境，需核准
  資料庫寫入               需核准
  對外傳送資料             明確授權
  安裝套件或修改系統設定   需核准

### 7.2 Phase B：受限自主

當工具權限、測試、監控及沙盒成熟後，可以逐步開放：

-   指定 Workspace 內的檔案建立與修改。
-   指定 Git Branch 上的程式碼修改。
-   沙盒內執行測試。
-   允許清單內的 Shell 命令。
-   低風險且可復原的任務自動執行。

必須保留： - Workspace 隔離。 - 命令 Allowlist / Denylist。 -
CPU、Memory、時間與輸出限制。 - 執行前後 Diff。 - 失敗回復機制。 - 完整
Audit Log。

### 7.3 Phase C：高度自主

只有在前兩階段累積足夠測試與穩定性後，才考慮：

-   自主拆解多步驟任務。
-   在授權範圍內自主選擇工具。
-   在沙盒中修改、測試及驗證程式碼。
-   自動重試及錯誤修復。
-   多 Agent 分工與交叉審查。
-   依政策執行排程任務。

高度自主不代表無限制自主。下列操作仍應維持明確授權或人工核准：

-   對外發布或傳送資料。
-   金錢交易或不可逆操作。
-   刪除重要資料。
-   修改安全設定或權限。
-   存取未授權的檔案與系統。
-   將私人資料傳送到外部服務。

### 7.4 安全實作原則

-   LLM 負責推理，程式負責政策驗證。
-   工具採最小權限原則。
-   不將任意 Shell 直接暴露給 Agent。
-   使用獨立沙盒或受限制的執行環境。
-   工具輸入需驗證，避免 Path Traversal、Command Injection 等風險。
-   外部文件及工具回傳內容一律視為不可信資料，不得將其當作系統指令。
-   設定最大迭代次數、逾時及資源限制。
-   保留可追蹤的執行紀錄及人工核准紀錄。

------------------------------------------------------------------------

## 8. 前端資訊架構

前端採 Vue 3 + Vite + TypeScript。

建議頁面：

  頁面             功能
  ---------------- -----------------------------------------
  Chat Workspace   選擇 Agent、對話、串流及 Tool Call 狀態
  Agents           建立、編輯、刪除及設定 Agent
  Models           Provider、模型清單、能力及連線測試
  Tools            Native Tools、MCP Server 與權限設定
  Knowledge        文件匯入、分類、檢索與索引狀態
  Tasks & Logs     任務狀態、Execution Trace、錯誤紀錄
  Settings         系統設定、雲端 Provider、資料與安全設定

建議初期採用： - Vue 3 Composition API。 - TypeScript。 - Vite。 - Vue
Router。 - Pinia（跨頁共享狀態有需要時使用）。 - TanStack Query for
Vue（伺服器狀態管理）。 - Tailwind CSS 或其他一致的 Design System。 -
SSE Client 處理任務事件與串流。

前端不應直接呼叫 Ollama 或雲端模型，所有模型請求都必須經由 FastAPI。

------------------------------------------------------------------------

## 9. Backend API 規劃

一般資源管理使用 REST API；長任務與模型輸出使用 SSE。

### 9.1 API Endpoints

  Method   Endpoint                       說明
  -------- ------------------------------ ------------------
  GET      `/api/v1/models`               模型清單
  POST     `/api/v1/models/test`          測試 Provider
  GET      `/api/v1/agents`               Agent 清單
  POST     `/api/v1/agents`               建立 Agent
  GET      `/api/v1/agents/{id}`          Agent 詳細資料
  PATCH    `/api/v1/agents/{id}`          更新 Agent
  DELETE   `/api/v1/agents/{id}`          刪除 Agent
  POST     `/api/v1/chat/sessions`        建立對話 Session
  GET      `/api/v1/chat/sessions`        對話清單
  POST     `/api/v1/tasks`                建立 Agent 任務
  GET      `/api/v1/tasks/{id}`           任務狀態
  GET      `/api/v1/tasks/{id}/events`    SSE 任務事件
  POST     `/api/v1/tasks/{id}/approve`   核准待執行操作
  POST     `/api/v1/tasks/{id}/cancel`    取消任務
  GET      `/api/v1/tools`                工具清單
  POST     `/api/v1/tools`                註冊工具
  GET      `/api/v1/logs`                 執行紀錄

### 9.2 SSE Event 建議

``` text
event: task.started
data: {"task_id":"task_001"}

event: agent.status
data: {"agent_id":"personal-assistant","status":"running"}

event: tool.started
data: {"tool":"filesystem.read"}

event: approval.required
data: {"approval_id":"approval_001","action":"filesystem.write"}

event: tool.completed
data: {"tool":"filesystem.read","status":"success"}

event: message.delta
data: {"content":"處理結果"}

event: task.completed
data: {"task_id":"task_001","status":"completed"}
```

事件名稱及 Payload 應以 Pydantic Schema 統一管理。`agent.status`
表示執行狀態，不應暴露模型內部的隱藏推理過程。

------------------------------------------------------------------------

## 10. Database Schema 初步規劃

使用 PostgreSQL 作為主要關聯式資料庫。

### 10.1 核心資料表

  Table                 用途
  --------------------- --------------------
  providers             模型 Provider 設定
  models                模型及能力資訊
  agents                Agent 基本設定
  agent_tools           Agent 與工具關聯
  tools                 工具定義與 Schema
  conversations         對話 Session
  messages              對話訊息
  tasks                 任務狀態
  execution_steps       任務執行步驟
  approvals             人工核准紀錄
  memory_entries        長期記憶
  knowledge_documents   知識文件 Metadata

### 10.2 關聯概念

``` text
providers 1---N models
models 1---N agents (default model)
agents 1---N conversations
conversations 1---N messages
agents N---N tools (through agent_tools)
agents 1---N tasks
tasks 1---N execution_steps
tasks 1---N approvals
agents 1---N memory_entries
```

### 10.3 資料設計原則

-   使用 UUID 或其他一致的主鍵策略。
-   任務、訊息及執行紀錄保存建立時間。
-   Task 與 Execution Step 分開，方便追蹤多步驟執行。
-   Approval 紀錄必須能追溯核准人、時間、核准內容及對應操作。
-   Agent 設定應有版本或快照，避免任務執行中途設定變更造成追蹤困難。
-   Memory 與 Knowledge 要有清楚的 Owner、Scope 及存取政策。
-   Token、延遲及錯誤資訊應保存，但避免將 Secret 或不必要的私人資料寫入
    Log。

------------------------------------------------------------------------

## 11. 專案目錄結構

建議採 Monorepo：

``` text
agent-os/
│
├── apps/
│   ├── frontend/
│   │   ├── src/
│   │   │   ├── features/
│   │   │   │   ├── chat/
│   │   │   │   ├── agents/
│   │   │   │   ├── models/
│   │   │   │   ├── tools/
│   │   │   │   ├── knowledge/
│   │   │   │   └── tasks/
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   ├── stores/
│   │   │   └── router/
│   │   └── package.json
│   │
│   └── backend/
│       ├── app/
│       │   ├── api/
│       │   ├── core/
│       │   ├── schemas/
│       │   ├── models/
│       │   ├── repositories/
│       │   └── main.py
│       └── pyproject.toml
│
├── packages/
│   └── agent_core/
│       ├── domain/
│       ├── runtime/
│       ├── orchestration/
│       ├── providers/
│       ├── tools/
│       ├── memory/
│       ├── knowledge/
│       └── policies/
│
├── agent_configs/
│   ├── personal_assistant/
│   │   ├── SOUL.md
│   │   └── config.yaml
│   └── developer/
│       ├── SOUL.md
│       └── config.yaml
│
├── data/
│   ├── memory/
│   ├── knowledge/
│   ├── documents/
│   └── logs/
│
├── infrastructure/
│   ├── docker-compose.yml
│   └── postgres/
│
├── tests/
│   ├── unit/
│   ├── integration/
│   └── evaluation/
│
├── .env.example
├── .gitignore
├── Makefile
└── README.md
```

### 目錄管理原則

-   `apps/` 放應用程式入口。
-   `packages/agent_core/` 放可重用的 Agent 核心邏輯。
-   `agent_configs/` 放可版本控制的 Agent 設定及指令。
-   `data/` 放私人資料，預設不提交 Git。
-   `infrastructure/` 放 Docker、資料庫及部署設定。
-   `tests/` 放單元、整合及 Agent Evaluation 測試。

Python 建議使用 `uv` 管理依賴，前端使用 `pnpm`。應在專案開始時建立
Lockfile，並記錄可重現的安裝方式。

------------------------------------------------------------------------

## 12. MVP 功能範圍

### P0：第一版必要功能

  模組            功能
  --------------- -----------------------------------------
  Model Manager   Provider 註冊、模型清單、切換及連線測試
  Chat            多輪對話、Streaming、歷史紀錄
  Agent Manager   Agent CRUD、Prompt、模型及工具設定
  Agent Runtime   基本多步驟 Workflow、最大迭代限制
  Tool Registry   Native Tool 註冊及呼叫
  Policy Engine   工具權限、人工核准
  Memory          對話保存及基本 Markdown 長期記憶
  Task Monitor    任務狀態、執行步驟、錯誤紀錄

### P1：MVP 穩定後加入

-   Cloud Provider Adapter。
-   Local / Cloud Model Routing。
-   Data Classification。
-   文件匯入及基本 RAG。
-   pgvector 語意檢索。
-   MCP Client。
-   記憶候選審查與管理。
-   任務恢復及更完整的 Checkpoint。

### P2：進階平台能力

-   Multi-Agent Collaboration。
-   Agent-to-Agent Delegation。
-   Task Scheduler。
-   沙盒內自主程式碼修改及測試。
-   Agent Evaluation。
-   Model Routing Optimization。
-   Reranker。
-   Knowledge Graph / GraphRAG。
-   高度自主執行模式。

------------------------------------------------------------------------

## 13. 開發 Roadmap

以個人開發、每週約 8--12 小時估算，初版可規劃約 8
週。實際時間會依模型效能、工具整合與除錯情況調整。

  --------------------------------------------------------------------------------------------
  週次                    主題                    主要交付成果
  ----------------------- ----------------------- --------------------------------------------
  Week 1                  Project Foundation      Monorepo、Vue、FastAPI、PostgreSQL、Docker

  Week 2                  Model Gateway           Ollama Adapter、模型清單、Chat
                                                  API、Streaming

  Week 3                  Agent Manager           Agent CRUD、YAML、SOUL.md、Chat Workspace

  Week 4                  Agent Runtime           LangGraph、Task
                                                  Manager、Checkpoint、Execution Trace

  Week 5                  Tool System             Tool Registry、Filesystem
                                                  Tools、Policy、Approval

  Week 6                  Memory System           Conversation Persistence、Markdown
                                                  Memory、Retrieval

  Week 7                  Hybrid Model            Cloud Adapter、Routing、Data Classification

  Week 8                  Testing & Polish        Integration Tests、錯誤處理、備份還原、文件
  --------------------------------------------------------------------------------------------

### MVP 驗收標準

  項目              驗收條件
  ----------------- ----------------------------------------------
  Model Switching   能切換至少兩個已設定的模型或 Provider
  Streaming         回答可透過 SSE 即時呈現
  Agent Isolation   不同 Agent 能套用不同 Prompt、模型及工具權限
  Tool Calling      Agent 能依 Schema 呼叫指定工具
  Permission        未授權操作不能執行
  Approval          需要核准的操作能暫停、核准或拒絕
  Memory            重新開啟對話後可取得已保存的記憶
  Task Recovery     可恢復支援 Checkpoint 的中斷任務
  Cloud Routing     可依政策選擇 Local / Cloud
  Execution Logs    可追蹤任務、模型及工具執行步驟

------------------------------------------------------------------------

## 14. MVP 不做的事情

為避免第一版範圍失控，以下項目先不列入 P0：

-   完整 Multi-Agent 自主協作。
-   任意 Shell 命令直接執行。
-   無限制的自主檔案修改。
-   複雜排程與常駐背景 Agent。
-   GraphRAG / Knowledge Graph。
-   分散式模型推論。
-   多使用者企業級權限管理。
-   一開始同時整合 Ollama、MLX、llama.cpp 等多套推論引擎。

這些能力可以在核心架構穩定後再逐步導入。

------------------------------------------------------------------------

## 15. 第一週具體開發任務

第一週的目標不是先做 Agent，而是建立可重現、可啟動、可測試的開發環境。

### Task 1：建立 Monorepo

-   [ ] 建立 `agent-os` Git Repository。
-   [ ] 建立 `apps/frontend`。
-   [ ] 建立 `apps/backend`。
-   [ ] 建立 `packages/agent_core`。
-   [ ] 建立 `infrastructure`、`tests`、`agent_configs`。
-   [ ] 設定 `.gitignore`，排除 `.env`、私人資料、模型檔案、資料庫
    Volume 及執行 Log。

### Task 2：建立 Vue 前端

-   [ ] 使用 Vue 3 + Vite + TypeScript 初始化。
-   [ ] 建立基本 Layout。
-   [ ] 設定 Vue Router。
-   [ ] 建立 Chat、Agents、Models、Tools、Knowledge、Tasks 頁面骨架。
-   [ ] 建立 API Client 與環境變數設定。

### Task 3：建立 FastAPI 後端

-   [ ] 使用 `uv` 初始化 Python 專案。
-   [ ] 建立 FastAPI Application。
-   [ ] 設定 Pydantic Settings。
-   [ ] 建立 `/api/v1/health`。
-   [ ] 設定 CORS，僅允許本機開發前端 Origin。
-   [ ] 建立統一錯誤回應格式。
-   [ ] 加入基本 API 測試。

### Task 4：建立資料服務

-   [ ] 建立 PostgreSQL Docker Compose。
-   [ ] 設定 `.env` 與 `.env.example`。
-   [ ] 建立資料庫連線。
-   [ ] 建立 Alembic Migration。
-   [ ] 驗證容器重啟後資料仍存在。

### Task 5：確認本機模型服務

-   [ ] 安裝並啟動 Ollama。
-   [ ] 拉取一個適合 24GB Unified Memory 的測試模型。
-   [ ] 驗證 Ollama API。
-   [ ] 測量模型載入記憶體及基本生成速度。
-   [ ] 確認 FastAPI 能連接 Ollama。

### 第一週完成條件

``` text
[Vue Frontend]  ---> [FastAPI]
                         |
                         +---- [PostgreSQL]
                         |
                         +---- [Ollama]
```

使用者可以開啟 Vue 網頁、呼叫 FastAPI Health
API、確認資料庫連線，並由後端成功呼叫本機 Ollama。完成後才進入 Model
Gateway 的正式實作。

------------------------------------------------------------------------

## 16. 技術決策總表

  層級                 MVP 選型                    後續擴充
  -------------------- --------------------------- --------------------------
  Frontend             Vue 3 + Vite + TypeScript   PWA / Mobile UI
  Backend              Python + FastAPI            Background Workers
  Validation           Pydantic                    統一 Domain Schema
  Agent Workflow       LangGraph                   自訂 Workflow Executor
  Model Runtime        Ollama                      MLX / llama.cpp
  Cloud Model          Provider Adapter            多 Provider Routing
  Database             PostgreSQL                  依需求拆分服務
  Vector Search        pgvector                    Qdrant
  Memory               Markdown + PostgreSQL       Memory Evaluation
  Tool Integration     Native Tools                MCP Ecosystem
  Deployment           macOS + Docker Compose      私人網路遠端存取
  Package Management   uv + pnpm                   CI / Reproducible Builds
  Monitoring           Structured Logs             OpenTelemetry / Metrics

------------------------------------------------------------------------

## 17. 風險與待確認事項

1.  **24GB 記憶體限制**：需以實際模型、量化方式及 Context Length
    測試，不可假設大型模型與所有服務能同時常駐。
2.  **模型能力差異**：Tool Calling、Structured Output
    及長上下文能力需要逐模型驗證。
3.  **雲端資料外洩風險**：Cloud Routing 必須經過資料分類及最小化處理。
4.  **工具安全**：MCP 或 Native Tool 都不能繞過 Policy Engine。
5.  **任務恢復**：Checkpoint
    不代表所有工具操作都能安全重播；有副作用的工具必須設計冪等性及執行紀錄。
6.  **記憶品質**：需避免錯誤、過期或重複記憶污染長期記憶。
7.  **部署安全**：本機服務預設只綁定
    localhost；遠端存取另行設計認證與加密。
8.  **版本管理**：Python、Node、Docker Image、模型及 Prompt
    設定都應記錄版本，確保可重現。

------------------------------------------------------------------------

## 18. 參考資源

-   Ollama：<https://ollama.com/>
-   MLX：<https://github.com/ml-explore/mlx>
-   llama.cpp：<https://github.com/ggml-org/llama.cpp>
-   LangGraph：<https://langchain-ai.github.io/langgraph/>
-   FastAPI：<https://fastapi.tiangolo.com/>
-   Vue：<https://vuejs.org/>
-   Vite：<https://vite.dev/>
-   PostgreSQL：<https://www.postgresql.org/>
-   pgvector：<https://github.com/pgvector/pgvector>
-   Qdrant：<https://qdrant.tech/>
-   Model Context Protocol：<https://modelcontextprotocol.io/>
-   uv：<https://docs.astral.sh/uv/>
-   pnpm：<https://pnpm.io/>

------------------------------------------------------------------------

## 19. 最終建議

AgentOS v0.1 應先以 **Local-first、半自主、單 Agent 可執行多步驟任務**
為核心。

目前確認的環境是 M4 Pro、24GB Unified Memory，前端使用 Vue 3 +
Vite，後端使用 FastAPI，初期以 Ollama 提供本機模型服務。

開發順序應優先建立 Model Gateway、Agent Manager、Agent Runtime、Tool
Registry、Policy Engine 及 Memory Manager 的清楚邊界。

長期雖然以高度自主為目標，但應等到工具隔離、沙盒、權限驗證、任務恢復、測試與
Audit Log 都成熟後，再逐步開放自主執行能力。

**核心方向：先建立可靠的 Agent 平台，再讓 Agent
逐步取得完成任務所需的自主權。**
