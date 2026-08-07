# 📘 InterVue AI - Comprehensive Project Documentation

Welcome to the official, end-to-end technical documentation for **InterVue AI** (Generative AI Mock Interview Platform). This document covers the system's problem statement, architectural designs, sequence workflows, state machines, module breakdowns, data models, and feature specifications.

---

## 📑 Table of Contents
- [1. Problem Statement & Executive Summary](#1-problem-statement--executive-summary)
- [2. Solution & Core Value Proposition](#2-solution--core-value-proposition)
- [3. Feature Modules Breakdown](#3-feature-modules-breakdown)
- [4. System Architecture & Component Interaction](#4-system-architecture--component-interaction)
- [5. Sequence Diagram: Live Evaluation Loop](#5-sequence-diagram-live-evaluation-loop)
- [6. Adaptive Engine State Machine](#6-adaptive-engine-state-machine)
- [7. Entity Relationship & Data Model](#7-entity-relationship--data-model)
- [8. User Experience & Application Flow](#8-user-experience--application-flow)
- [9. Performance & Infrastructure Matrix](#9-performance--infrastructure-matrix)

---

## 1. Problem Statement & Executive Summary

### 🚨 Problem Statement
Modern software engineering candidates face severe challenges when preparing for high-stakes technical interviews (AI/ML Engineer, Full-Stack Developer, Data Scientist, System Architect):

1. **High Financial Barrier:** Private human mock interview platforms charge **$80 to $200 per hour**, creating a major inequity for candidates.
2. **Static & Un-adaptive Questioning:** Traditional prep websites offer static question lists that do not adapt to candidate proficiency or drill into system trade-offs.
3. **High Latency in Legacy AI Tools:** Standard LLM API endpoints often take **5 to 10 seconds** to generate feedback, breaking conversational realism.
4. **Lack of Objective Multi-Factor Rubrics:** Most automated tools provide generic text summaries without granular scoring across Clarity, Technical Depth, and Communication.

---

## 2. Solution & Core Value Proposition

**InterVue AI** solves these challenges by combining a Next.js 14 App Router frontend with Groq's hardware LPU inference pipeline (`llama-3.1-8b-instant` model):

- **Sub-500ms Real-Time Evaluation:** Groq's high-speed LPU engine generates granular 3-factor metric rubrics in under ~500ms.
- **Dynamic Adaptive Difficulty:** Question complexity scales dynamically based on candidate performance.
- **Zero-Cost Operation:** Completely free-tier operational stack (Groq Free Tier + Firebase Auth & Firestore).
- **Interactive Multimedia Sandbox:** Live WebCam stream preview, Voice Speech-to-Text dictation, and Text-to-Speech voice reader.

---

## 3. Feature Modules Breakdown

```
                             ┌──────────────────────────────────────┐
                             │          InterVue AI Modules         │
                             └──────────────────┬───────────────────┘
                                                │
       ┌────────────────────┬───────────────────┼───────────────────┬────────────────────┐
       │                    │                   │                   │                    │
       ▼                    ▼                   ▼                   ▼                    ▼
┌──────────────┐   ┌────────────────┐  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────────┐
│ Hero Sandbox │   │ Adaptive Engine│  │ Real-Time Eval  │  │ Video Viewport  │  │ Candidate Portal │
└──────────────┘   └────────────────┘  └─────────────────┘  └─────────────────┘  └──────────────────┘
```

### 3.1 Hero Landing Page & Sandbox Module (`app/page.tsx`)
- Modern light-mode interface with soft pastel background accents, warm coral buttons (`#FF5C38`), and Playfair Display serif headlines.
- **Interactive Live Viewport Preview:** Live camera feed mockup paired with an AI assistant chat window featuring tab navigation (`Meeting Summary`, `Transcript`, `Follow-ups`).
- **Target Role Showcase:** Role cards for AI/ML Engineer, Full-Stack Developer, Data Scientist, System Architect, and Product Manager.

### 3.2 Adaptive Interview Engine (`app/api/generate-question/route.ts`)
- Accepts target role, seniority level (Junior, Mid-Level, Senior, Lead/Staff), and candidate answer history.
- Context injection evaluates past overall scores ($S \in [1, 10]$) to adjust prompt difficulty:
  - $S \ge 8$: Escalates to complex system design edge cases and distributed trade-offs.
  - $S < 6$: Shifts to foundational clarifying questions.

### 3.3 Real-Time Evaluation & Rubric Module (`app/api/evaluate/route.ts`)
- Computes structured JSON scoring across three factors:
  - **Clarity Score (1-10):** Structural organization and conciseness.
  - **Technical Depth Score (1-10):** Trade-off analysis, system design principles, and syntax correctness.
  - **Communication Score (1-10):** STAR format alignment and professional terminology.
- Outputs strengths, key improvement points, and an ideal sample response.

### 3.4 Video/Audio Live Viewport Module (`app/interview/page.tsx`)
- WebCam camera stream toggles using HTML5 `getUserMedia`.
- Speech-to-Text (STT) voice dictation via Web Speech API.
- Text-to-Speech (TTS) voice reader for audio question synthesis.

### 3.5 Candidate Dashboard Module (`app/dashboard/page.tsx`)
- Displays aggregate metrics: Total Rounds, Average Tech Depth, Communication Rating, Offer Readiness Index.
- Interactive modal viewer to inspect historical session transcripts stored in Firestore / LocalStorage.

---

## 4. System Architecture & Component Interaction

The following Mermaid diagram details the end-to-end component topology and data flow between client modules, backend API handlers, Groq LPU inference, and Firebase storage:

```mermaid
flowchart TD
    subgraph Client["Client Tier (Browser)"]
        UI["Next.js App Router UI"]
        CAM["WebCam Stream (MediaDevices)"]
        STT["Voice Speech Dictation (STT)"]
        TTS["Voice Reader (SpeechSynthesis)"]
    end

    subgraph Server["Server Tier (Next.js Node.js Engine)"]
        GEN["/api/generate-question"]
        EVAL["/api/evaluate"]
        SUMM["/api/summary"]
        GROQ_LIB["Groq SDK Client (lib/groq.ts)"]
    end

    subgraph AI["AI Inference Tier (Groq LPUs)"]
        LLM["Llama-3.1-8b-instant LPU Hardware"]
    end

    subgraph DB["Persistence Tier (Firebase / LocalStorage)"]
        AUTH["Firebase Auth"]
        STORE["Firestore DB / Local Storage"]
    end

    UI --> CAM
    UI --> STT
    UI --> TTS
    UI -- "POST {role, seniority}" --> GEN
    UI -- "POST {answer, question}" --> EVAL
    UI -- "POST {transcript}" --> SUMM

    GEN --> GROQ_LIB
    EVAL --> GROQ_LIB
    SUMM --> GROQ_LIB

    GROQ_LIB -- "Sub-500ms Inference" --> LLM
    LLM -- "Structured JSON" --> GROQ_LIB

    UI -- "Save Session Telemetry" --> STORE
    UI -- "User Credentials" --> AUTH
```

---

## 5. Sequence Diagram: Live Evaluation Loop

This diagram illustrates the step-by-step communication cycle during an active candidate interview session:

```mermaid
sequenceDiagram
    autonumber
    actor Candidate as Candidate / User
    participant Viewport as Live Viewport UI (interview/page.tsx)
    participant API_Gen as Next.js (/api/generate-question)
    participant API_Eval as Next.js (/api/evaluate)
    participant Groq as Groq LPU (Llama-3.1-8b)
    participant Storage as Firebase / LocalStorage

    Candidate->>Viewport: Selects Role (e.g. Senior AI/ML Engineer) & Starts Session
    Viewport->>API_Gen: POST { role, seniority, topic, previousQA: [] }
    API_Gen->>Groq: Prompt: Generate adaptive question #1
    Groq-->>API_Gen: JSON { question, contextHint, category }
    API_Gen-->>Viewport: Question #1 Payload
    Viewport->>Candidate: Speaks Question (TTS) & Displays Prompt

    Candidate->>Viewport: Submits Answer (Voice STT or Text Input)
    Viewport->>API_Eval: POST { question, candidateAnswer }
    API_Eval->>Groq: Prompt: Evaluate technical answer against rubric
    Groq-->>API_Eval: JSON { clarityScore, techDepthScore, strengths, idealAnswer }
    API_Eval-->>Viewport: Real-Time Evaluation Scores (Clarity, Tech Depth, Comm)

    Viewport->>Candidate: Renders Animated Gauge Scores & Feedback
    Viewport->>API_Gen: POST { questionIndex: 1, previousQA: [History] }
    API_Gen->>Groq: Prompt: Generate question #2 (Adapted based on Q1 score)
    Groq-->>API_Gen: JSON { question #2 }
    API_Gen-->>Viewport: Question #2 Payload

    Note over Candidate, Storage: Session Continues until 3 Questions Complete
    Viewport->>Storage: Saves Full Session Telemetry & Transcript
```

---

## 6. Adaptive Engine State Machine

The adaptive prompt engine calculates candidate proficiency and transitions between difficulty states:

```mermaid
stateDiagram-v2
    [*] --> InitializedSession: User selects Role & Seniority

    state InitializedSession {
        [*] --> FetchQuestion1
        FetchQuestion1 --> AwaitingAnswer
    }

    AwaitingAnswer --> EvaluatingResponse: Candidate submits answer
    EvaluatingResponse --> EvaluateScores: Groq computes overall score S (1-10)

    state EvaluateScores {
        [*] --> CheckScore
        CheckScore --> EscalateDifficulty: S >= 8 (High Mastery)
        CheckScore --> StandardDifficulty: 6 <= S < 8 (Good Standing)
        CheckScore --> FoundationalSupport: S < 6 (Needs Improvement)
    }

    EscalateDifficulty --> FetchNextQuestion: Inject Advanced Edge-Case Context
    StandardDifficulty --> FetchNextQuestion: Inject Standard Senior Technical Context
    FoundationalSupport --> FetchNextQuestion: Inject Clarifying Prompt Context

    FetchNextQuestion --> AwaitingAnswer: Question Count < 3
    FetchNextQuestion --> CompletedSession: Question Count >= 3

    state CompletedSession {
        [*] --> TriggerConfetti
        TriggerConfetti --> SaveTelemetry
        SaveTelemetry --> RenderScorecard
    }

    RenderScorecard --> [*]
```

---

## 7. Entity Relationship & Data Model

The database data model for users, interview sessions, transcripts, and evaluation metrics:

```mermaid
erDiagram
    USER ||--o{ INTERVIEW_SESSION : "conducts"
    INTERVIEW_SESSION ||--|{ TRANSCRIPT_ITEM : "contains"
    TRANSCRIPT_ITEM ||--|| EVALUATION_METRICS : "evaluated_by"

    USER {
        string uid PK
        string displayName
        string email
        string photoURL
        timestamp createdAt
    }

    INTERVIEW_SESSION {
        string id PK
        string userId FK
        string role
        string seniority
        string topic
        string date
        float totalScore
        float clarityScore
        float techScore
        float commScore
        int questionsCount
        timestamp createdAt
    }

    TRANSCRIPT_ITEM {
        int questionIndex
        string question
        string contextHint
        string category
        string candidateAnswer
    }

    EVALUATION_METRICS {
        int clarityScore
        int techDepthScore
        int communicationScore
        int overallScore
        string_array strengths
        string_array improvements
        string idealAnswer
        string followUpQuestion
    }
```

---

## 8. User Experience & Application Flow

```mermaid
graph LR
    A["Landing Page (/)"] -->|Click Get Started| B["Configure Modal"]
    B -->|Select Role & Seniority| C["Live Interview Room (/interview)"]
    C -->|Q1: Voice/Text Answer| D["Groq Real-Time Evaluation"]
    D -->|Q2 & Q3 Adaptive Loop| E["Completion Confetti & Summary"]
    E -->|Click View Dashboard| F["Candidate Portal (/dashboard)"]
    F -->|Click Review Report| G["Transcript Drawer Modal"]
```

---

## 9. Performance & Infrastructure Matrix

| Subsystem | Target SLA | Engine / Tech |
| :--- | :--- | :--- |
| **Question Generation** | `<450ms` | Groq `llama-3.1-8b-instant` |
| **Answer Evaluation** | `<500ms` | Groq `llama-3.1-8b-instant` |
| **Voice Speech-to-Text** | `Real-time` | HTML5 Web Speech API |
| **Session Storage** | `<100ms` | Firebase Firestore DB / LocalStorage |
| **Page First Contentful Paint** | `<0.8s` | Next.js 14 App Router SSR |
