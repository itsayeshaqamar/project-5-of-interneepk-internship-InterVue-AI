# 🔌 InterVue AI - API Reference Manual

Complete API specifications for InterVue AI backend endpoints. All routes are hosted under `/api/` as Next.js Route Handlers.

---

## 📑 Endpoints Overview

| Endpoint | Method | Description | Content-Type |
| :--- | :--- | :--- | :--- |
| [`/api/generate-question`](#1-post-apigenerate-question) | `POST` | Generates role-specific adaptive interview questions | `application/json` |
| [`/api/evaluate`](#2-post-apievaluate) | `POST` | Performs sub-second evaluation of candidate answers | `application/json` |
| [`/api/summary`](#3-post-apisummary) | `POST` | Synthesizes transcript into final hiring recommendation | `application/json` |

---

## 1. `POST /api/generate-question`

Dynamically generates adaptive questions matching the user's targeted tech stack and seniority level.

### Request Headers
```http
Content-Type: application/json
```

### Request Body
```json
{
  "role": "AI/ML Engineer",
  "seniority": "Senior",
  "topic": "LLMs & Vector Databases",
  "questionIndex": 0,
  "previousQA": []
}
```

### Response Schema (`200 OK`)
```json
{
  "question": "How does your vector retrieval layer address tenant data isolation during RAG querying?",
  "contextHint": "Focus on namespace-level partitioning versus metadata field payload filtering.",
  "category": "Architecture"
}
```

### cURL Example
```bash
curl -X POST http://localhost:3000/api/generate-question \
  -H "Content-Type: application/json" \
  -d '{
    "role": "Full-Stack Developer",
    "seniority": "Senior",
    "topic": "System Design",
    "questionIndex": 0,
    "previousQA": []
  }'
```

---

## 2. `POST /api/evaluate`

Evaluates candidate technical answers in real-time, returning metric scores out of 10.

### Request Headers
```http
Content-Type: application/json
```

### Request Body
```json
{
  "role": "Full-Stack Developer",
  "seniority": "Senior",
  "question": "Explain how Next.js Server Components optimize bundle size compared to Client Components.",
  "candidateAnswer": "Server Components run exclusively on the server at request time, which keeps large dependencies out of the browser JS bundle. Client components handle interactivity using use client."
}
```

### Response Schema (`200 OK`)
```json
{
  "clarityScore": 9,
  "techDepthScore": 8,
  "communicationScore": 9,
  "overallScore": 9,
  "strengths": [
    "Accurate explanation of bundle size optimization",
    "Correct distinction of client directive usage"
  ],
  "improvements": [
    "Elaborate on server context serialization boundaries"
  ],
  "idealAnswer": "Server Components execute exclusively on the server, eliminating zero-bundle-size dependencies on the client while preserving security credentials.",
  "followUpQuestion": "How would you handle sharing state between deep client components without prop drilling?"
}
```

---

## 3. `POST /api/summary`

Generates a hiring scorecard summary after completing all interview questions.

### Request Body
```json
{
  "role": "AI/ML Engineer",
  "seniority": "Senior",
  "transcript": [
    {
      "question": "How do you handle context window overflow?",
      "answer": "Using parent-child chunking and metadata filtering.",
      "evaluation": { "techDepthScore": 9, "clarityScore": 9, "communicationScore": 9 }
    }
  ]
}
```

### Response Schema (`200 OK`)
```json
{
  "overallRating": 9.0,
  "hireDecision": "Strong Hire",
  "summaryHeadline": "Demonstrated exceptional mastery of distributed retrieval and vector architecture.",
  "topStrengths": [
    "Deep understanding of retrieval trade-offs",
    "Clear architectural articulation"
  ],
  "criticalGaps": [
    "Explore automated index re-balancing edge cases"
  ],
  "actionableAdvice": [
    "Practice presenting edge-case recovery scenarios under tight latency SLAs"
  ]
}
```
