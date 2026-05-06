# SkillBridge AI

> **Connecting talent to opportunity through skills, not degrees.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Status: In Development](https://img.shields.io/badge/Status-In%20Development-yellow.svg)]()
[![Stack: React + FastAPI](https://img.shields.io/badge/Stack-React%20%2B%20FastAPI-informational.svg)]()

---

## Table of Contents

- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Target Users](#target-users)
- [Core Features](#core-features)
- [User Flows](#user-flows)
- [Tech Stack](#tech-stack)
- [Database Schema](#database-schema)
- [API Overview](#api-overview)
- [Non-Functional Requirements](#non-functional-requirements)
- [Success Metrics (MVP)](#success-metrics-mvp)
- [UI Screens](#ui-screens)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Roadmap](#roadmap)
- [Contributing](#contributing)

---

## Overview

**SkillBridge AI** is an AI-powered employment matching platform that re-imagines how candidates find jobs and how recruiters discover talent — by centering the entire experience around **skills**, not pedigree.

Traditional hiring filters on degrees, GPA, and college tier. SkillBridge shifts that lens:

```
Traditional:  Degree  →  Job
SkillBridge:  Skills  →  Opportunity  →  Growth
```

The platform parses resumes, runs skill assessments, computes compatibility scores between candidates and job descriptions, identifies skill gaps, and generates personalised learning roadmaps to close those gaps — all in one unified experience.

---

## Problem Statement

### Candidate Pain Points
| Problem | Impact |
|---|---|
| Unaware of market skill demand | Misaligned preparation |
| Doesn't know which skills are missing | No clear upskilling path |
| Poorly optimised resume | Filtered out by ATS before human review |
| Difficult job discovery | Time wasted on irrelevant applications |
| No structured career planning | Reactive rather than proactive growth |

### Recruiter Pain Points
| Problem | Impact |
|---|---|
| Noisy, unstructured resumes | Manual effort to extract signal |
| Degree-centric filtering | Misses strong non-traditional candidates |
| High skill mismatch in shortlists | Prolonged, expensive hiring cycles |
| No standardised candidate scoring | Subjective, inconsistent decisions |

SkillBridge solves both sides of the market simultaneously.

---

## Target Users

### Primary — College Students
- Seeking internships and campus placements
- Need placement preparation guidance
- Want resume analysis and skill gap feedback
- Looking for a structured learning roadmap

### Secondary — Fresh Graduates
- Actively job hunting
- Need to build a strong, verifiable skills profile
- Looking for upskilling resources aligned to real job requirements

### Tertiary — Recruiters / HR Teams
- Post job descriptions and receive ranked, skill-matched candidates
- Filter and search candidates by specific skill sets
- Reduce time-to-hire through intelligent pre-screening

---

## Core Features

### A. Authentication
- Email OTP and Google OAuth (via InsForge Auth)
- Forgot password / reset flow
- Profile management

### B. Resume Analyzer
- PDF upload and storage (InsForge Storage)
- Automated text extraction and NLP-based skill parsing
- ATS friendliness scoring
- Strengths summary and improvement suggestions
- Confidence scoring per extracted skill

### C. Skill Assessment Engine
- MCQ modules: Aptitude, Logical Reasoning, Communication
- Coding challenges (auto-evaluated)
- Soft skills self-evaluation
- Output: normalised skill score vector, e.g.:
  ```json
  {
    "Python": 82,
    "SQL": 65,
    "React": 74,
    "Aptitude": 71,
    "Communication": 60
  }
  ```

### D. AI Matching Engine
- Computes cosine similarity between candidate skill vector and job requirement vector
- Inputs: resume skills + assessment scores + user preferences + job data
- Outputs: ranked job matches with compatibility % and human-readable explanations
  ```
  Match Score: 92% — Strong Python & SQL; React slightly below threshold
  Match Score: 84% — Good domain fit; missing AWS certification
  Match Score: 77% — Salary expectation slightly above range
  ```

### E. Skill Gap Engine
- Identifies missing hard skills, certifications, and soft skills relative to target roles
- Benchmarks against real job description data

### F. Personalised Learning Roadmap
- Generates 30 / 60 / 90-day structured plans to close skill gaps
- Curates resources from YouTube, Coursera, Udemy, and NPTEL
- Ranked by: free-first, relevance, and estimated time-to-complete

### G. AI Resume Builder
- Generates ATS-optimised resumes from profile data
- Multiple professional templates
- Export to PDF

### H. Career Progress Tracker
- Dashboard showing: profile strength, employability score, skill growth over time, completed courses, interview readiness
- Weekly improvement nudges

### I. Recruiter Portal *(Stretch Goal)*
- Recruiters post job descriptions
- System returns ranked candidate leaderboard
- Skill-based filtering and search

---

## User Flows

```
1. Signup / Login
   └── Email OTP or Google OAuth → InsForge Auth session created

2. Profile Setup
   └── Personal info → Education details → Job preferences

3. Resume Upload
   └── PDF upload → Text extraction → NLP skill parsing
       → Embeddings generated → Skills + confidence scores saved to DB

4. Skill Assessment
   └── Aptitude / Coding / Communication modules
       → Normalised score vector stored

5. AI Job Matching
   └── User vector + Job vectors → Similarity ranking
       → Top matches with % score and explanations returned

6. Skill Gap & Roadmap
   └── Gap analysis → 30/60/90-day learning plan
       → Curated resource links per missing skill

7. Progress Tracking
   └── Dashboard → Skill growth chart → Employability score trend
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React, TypeScript, Tailwind CSS, ShadCN UI |
| **Backend** | FastAPI (Python) |
| **AI / NLP** | spaCy, sentence-transformers, scikit-learn |
| **LLM (optional)** | OpenAI GPT-4o / Google Gemini |
| **Database** | InsForge (PostgreSQL) |
| **File Storage** | InsForge Storage (`resumes/` bucket) |
| **Authentication** | InsForge Auth (OTP + OAuth) |
| **Hosting — Frontend** | Vercel |
| **Hosting — Backend** | Render |

---

## Database Schema

```sql
-- Core user identity
Users          { id, name, email, created_at }

-- Extended profile
Profiles       { user_id, education, experience, target_role, city, bio }

-- Skills taxonomy
Skills         { id, name, category }

-- Per-user skill scores (from resume + assessment)
User_Skills    { user_id, skill_id, score, confidence }

-- Resume storage and parsed output
Resumes        { id, user_id, url, parsed_text, ats_score }

-- Assessment results
Assessments    { id, user_id, type, score }

-- Job listings
Jobs           { id, title, company, description, salary, location }

-- Skills required per job (weighted)
Job_Skills     { job_id, skill_id, weight }

-- Match results
Matches        { user_id, job_id, score, reason }

-- Learning resources
Courses        { id, title, link, skill, provider }

-- Generated roadmaps
Roadmaps       { user_id, plan, duration }
```

---

## API Overview

> Full OpenAPI spec available at `/docs` when the backend is running.

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/auth/signup` | Register with email OTP |
| `POST` | `/auth/login` | Login and receive JWT |
| `POST` | `/resume/upload` | Upload and parse PDF resume |
| `GET` | `/resume/{user_id}` | Fetch parsed resume data |
| `POST` | `/assessment/submit` | Submit assessment answers |
| `GET` | `/match/{user_id}` | Get ranked job matches |
| `GET` | `/gap/{user_id}` | Get skill gap analysis |
| `GET` | `/roadmap/{user_id}` | Get learning roadmap |
| `GET` | `/jobs` | List available jobs |
| `POST` | `/jobs` | Admin: post a new job |
| `GET` | `/progress/{user_id}` | Get progress dashboard data |

---

## Non-Functional Requirements

| Requirement | Target |
|---|---|
| Page load time | < 3 seconds |
| API response time | < 2 seconds (p95) |
| Match/recommendation latency | < 5 seconds |
| Concurrent users (MVP scale) | 10,000 |
| Resume parsing accuracy | > 80% skill extraction accuracy |
| Security | JWT auth, Row-Level Security (RLS) in InsForge, encrypted storage |

---

## Success Metrics (MVP)

- [ ] Resume parsed and skills extracted successfully
- [ ] Skill extraction accuracy > 80%
- [ ] Job recommendations returned in < 5 seconds
- [ ] At least 3 relevant job matches shown per user
- [ ] Skill gap identified for every matched job
- [ ] 30/60/90-day roadmap generated successfully

---

## UI Screens

| # | Screen |
|---|---|
| 1 | Landing / Home |
| 2 | Sign Up / Login |
| 3 | User Dashboard |
| 4 | Resume Upload & Analysis |
| 5 | Skill Assessment |
| 6 | Job Matches |
| 7 | Skill Gap View |
| 8 | Learning Roadmap |
| 9 | Resume Builder |
| 10 | Recruiter Portal *(stretch)* |

---

## Project Structure

```
skillbridge-ai/
├── frontend/                  # React + TypeScript app
│   ├── src/
│   │   ├── components/        # Reusable UI components (ShadCN)
│   │   ├── pages/             # Route-level page components
│   │   ├── hooks/             # Custom React hooks
│   │   ├── lib/               # API client, utilities
│   │   └── types/             # TypeScript interfaces
│   └── public/
│
├── backend/                   # FastAPI application
│   ├── app/
│   │   ├── api/               # Route handlers
│   │   ├── services/          # Business logic (matching, NLP, roadmap)
│   │   ├── models/            # Pydantic models
│   │   ├── db/                # InsForge client, queries
│   │   └── core/              # Config, auth, security
│   └── requirements.txt
│
├── ai/                        # AI/ML pipeline modules
│   ├── resume_parser.py       # spaCy-based skill extraction
│   ├── embeddings.py          # sentence-transformers vectorisation
│   ├── matcher.py             # Cosine similarity matching
│   └── gap_engine.py          # Skill gap computation
│
└── README.md
```

---

## Getting Started

### Prerequisites
- Node.js >= 18
- Python >= 3.10
- An InsForge project (free tier works for development)

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### AI Pipeline (optional local run)

```bash
cd ai
pip install spacy sentence-transformers scikit-learn
python -m spacy download en_core_web_sm
```

---

## Environment Variables

Create a `.env` file in both `frontend/` and `backend/` using the templates below.

**`frontend/.env`**
```
VITE_INSFORGE_URL=your_insforge_url
VITE_INSFORGE_ANON_KEY=your_insforge_anon_key
VITE_API_BASE_URL=http://localhost:8000
```

**`backend/.env`**
```
INSFORGE_URL=your_insforge_url
INSFORGE_SERVICE_KEY=your_insforge_service_role_key
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=optional_for_llm_features
GEMINI_API_KEY=optional_for_llm_features
```

---

## Roadmap

### Phase 1 — MVP
- [x] PRD finalised
- [ ] InsForge project setup (Auth, DB, Storage)
- [ ] Resume upload + NLP skill extraction pipeline
- [ ] Basic job matching engine (cosine similarity)
- [ ] Skill gap identification
- [ ] Core UI screens (dashboard, resume, matches, roadmap)

### Phase 2 — Enhanced Intelligence
- [ ] Assessment engine (MCQ + coding challenges)
- [ ] LLM-powered resume summary and feedback
- [ ] Learning roadmap with curated resource links
- [ ] ATS resume builder with PDF export

### Phase 3 — Growth
- [ ] Recruiter portal with candidate leaderboard
- [ ] Admin analytics dashboard
- [ ] Mobile-responsive optimisation
- [ ] OAuth integrations (LinkedIn profile import)
- [ ] Employer API for direct job posting

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m "feat: describe your change"`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

Please follow [Conventional Commits](https://www.conventionalcommits.org/) for commit messages.

---

> Built with the belief that your skills define your potential — not where you studied.
