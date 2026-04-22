# EduGuide AI

Intelligent Education Counseling Chatbot powered by Gemini AI.

## Project Overview

EduGuide AI is a modern web-based education counseling chatbot built with Next.js App Router and TypeScript.  
It helps students with questions about courses, universities, admissions, careers, academic topics, and research.

The chatbot is strictly limited to the education domain and is designed to be assignment-ready, explainable, and demo-friendly.

## Core Features

- Premium chat UI with glassmorphism styling and smooth animations
- Suggestion chips for quick starter prompts
- Gemini-powered natural language understanding and response generation
- Education-domain control layer to block unrelated questions
- Optional factual grounding via:
  - College Scorecard API (universities/admissions/cost)
  - Wikipedia API (topic explanations)
  - OpenAlex API (research papers)
- Friendly fallback and API-failure handling
- No database and no authentication required

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Node.js route handlers in Next.js
- Google Gemini API (`@google/generative-ai`)
- Optional public APIs: College Scorecard, Wikipedia, OpenAlex

## 3-Layer Chatbot Architecture

### 1. Natural Language Interface

Frontend chat experience:

- Chat layout
- Message bubbles
- Input box + send button
- Suggestion chips
- Loading/typing indicator
- Clear conversation action

Main files:

- `src/components/ChatUI.tsx`
- `src/components/MessageBubble.tsx`
- `src/components/ChatInput.tsx`
- `src/components/SuggestionChips.tsx`
- `src/components/LoadingDots.tsx`

### 2. Inference Engine

Gemini is the primary inference engine.

- Understands user intent in natural language
- Generates education-focused responses
- Uses a strict system prompt for behavior control

Thin control logic (in API route) handles:

- education-domain filtering
- optional grounding data selection
- response and fallback handling

Main files:

- `src/services/gemini.service.ts`
- `src/app/api/chat/route.ts`
- `src/lib/prompts.ts`
- `src/lib/helpers.ts`

### 3. Knowledge Layer

- Primary: Gemini model knowledge
- Supplementary: external public APIs for structured facts

Main files:

- `src/services/college.service.ts`
- `src/services/wikipedia.service.ts`
- `src/services/openalex.service.ts`

Assignment justification statement:

> This chatbot uses Google Gemini AI as its inference engine and primary knowledge source. Instead of a traditional database, it relies on the model’s trained knowledge and external APIs to provide dynamic, real-time educational information.
>
> The chatbot uses Gemini AI as its primary knowledge and reasoning engine, supplemented by external APIs for structured data.

## Gemini Integration

Gemini service:

- initializes Google Generative AI client
- applies the EduGuide system prompt
- sends user message (+ optional grounding context)
- returns model response

The system prompt restricts answers to education topics and ensures clear, concise output.

## Project Structure

```text
src/
  app/
    api/chat/route.ts
    chat/page.tsx
    layout.tsx
    page.tsx
  components/
    ChatUI.tsx
    MessageBubble.tsx
    ChatInput.tsx
    SuggestionChips.tsx
    LoadingDots.tsx
  services/
    gemini.service.ts
    college.service.ts
    wikipedia.service.ts
    openalex.service.ts
  lib/
    prompts.ts
    helpers.ts
    types.ts
    constants.ts
```

## Setup Instructions

1. Install dependencies

```bash
npm install
```

2. Create environment file

Copy `.env.example` to `.env` and configure values.

3. Run development server

```bash
npm run dev
```

Open: `http://localhost:3000`

4. Build production

```bash
npm run build
npm run start
```

## Environment Variables

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash
COLLEGE_SCORECARD_API_KEY=your_college_scorecard_api_key
OPENALEX_MAILTO=your_email@example.com
```

Notes:

- `GEMINI_API_KEY` is required.
- `GEMINI_MODEL` is optional; default is `gemini-2.5-flash`.
- `COLLEGE_SCORECARD_API_KEY` is optional but recommended for institution queries.
- `OPENALEX_MAILTO` is optional and used for polite OpenAlex requests.

## Chat Flow

1. User sends message from chat UI
2. Frontend posts to `/api/chat`
3. API route checks education-domain control
4. API route optionally fetches grounding data from public APIs
5. Gemini generates response
6. Response returns to UI and is rendered in assistant bubble

## Demo Test Queries

- Hello
- What is artificial intelligence?
- Best universities for computer science
- Career in data science
- What is machine learning?
- How to apply for university?
- Find research papers on AI

## Limitations

- Domain filtering is keyword-based and may reject unusual valid phrasing
- API grounding is heuristic, not full semantic retrieval
- No persistent chat history (session memory only)

## Future Improvements

- Stronger education intent classifier
- Multi-turn context summarization for long conversations
- Better source attribution per sentence
- Regional education packs and scholarship-specific flows
- Optional export of chat session as PDF for counseling reports
