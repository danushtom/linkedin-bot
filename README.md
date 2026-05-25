# LinkedIn Bot Automator

![Project Status](https://img.shields.io/badge/Status-MVP-blue.svg)

An AI-powered automation and content scheduling platform that allows users to create content once and automatically schedule it to be posted on LinkedIn (with future expansion to other platforms like X, Medium, Instagram, and GitHub).

## 🚀 Product Overview

The bot functions as a centralized content engine that:
- Stores content buckets and structures.
- Schedules posts at specific times.
- Automatically executes background posting without requiring the user interface to remain open.
- Records post statuses (PENDING, SENT, FAILED).
- Uses AI to transform cheap bullet outlines into full-fledged, engaging LinkedIn posts to save on token costs.

This MVP is built as a backend-first system with a simple API that supports a lightweight UI.

## 📌 Core MVP Features

1. **Create Scheduled Posts:** Store content, select platform, set scheduled date and time.
2. **Content Storage System:** Persists all posts, metadata, status, and API logs in the database.
3. **Automated Scheduler Service:** Background cron job (Node-cron / BullMQ) to queue and post content exactly when scheduled.
4. **LinkedIn Integration:** Official LinkedIn API integration handling auth headers, payloads, and error handling.
5. **Status Tracking & Update:** Granular states for each post (`PENDING`, `SENT`, `FAILED`).
6. **Automatic Retry Logic:** Simple failure logging with potential future retry rules.
7. **RESTful API:** Exposes endpoints for frontend integration to manage and visualize the content calendar.

## 🧠 AI Content Generation Workflow

To ensure high-quality content while optimizing for API costs, the content generation is broken down into multiple stages:

1. **Define Content Buckets:** Store rotating themes (Tech Insights, Career Advice, etc.) so your audience recognizes your voice.
2. **Post Structures:** Provide skeleton templates (e.g., Hook → Value → CTA) to shape AI outputs.
3. **Topic Generation (Cheap):** Use lightweight models to brainstorm 10-12 word topics.
4. **Bullet Outline (Cheap):** Generate quick bullet points from topics.
5. **Final Expansion (Powerful):** Transform the bullet outline into a LinkedIn-style post using context, tone constraints, and a strict template.

## 🛠 Tech Stack

- **Backend:** Node.js, Express, TypeScript, Prisma (ORM), BullMQ, Redis, node-cron
- **Database:** PostgreSQL / MongoDB (via Prisma)
- **AI / Services:** OpenAI, Axios for LinkedIn API
- **Frontend:** *See `frontend/` directory for details*

## 🔧 Architecture & Modularity

- **Platform Agnostic Execution:** Post handlers are modularized (`backend/platform/linkedin.js`). This architecture ensures seamless future integration with Twitter, GitHub, etc., without altering core logic.
- **Environment-based Configs:** Configured perfectly for EC2, Render, Vercel, or Docker.
- **Background Workers:** Independent node processes handling queue tasks without blocking API traffic.

## ⚙️ Setup & Installation

### Prerequisites
- Node.js (v20+)
- Redis Server (for BullMQ)
- PostgreSQL/MongoDB (Configured via Prisma)

### Backend Setup
```bash
cd backend
npm install
# or if using pnpm/yarn
# pnpm install

# Setup your environment variables
cp .env.example .env

# Generate prisma client and push schema
npm run prisma:generate
npm run prisma:push

# Start the development server
npm run dev
```

### Starting the Worker
```bash
cd backend
npm run worker
```

## 🧭 Roadmap

- [ ] Twitter/X Integration
- [ ] Media Support (Images/Carousels)
- [ ] Token Refresh Automation
- [ ] Retry Queue Enhancements
- [ ] Drag-and-drop Content Calendar UI
- [ ] Engagement Automation (Auto-comments)

## 📄 License

This project is licensed under the MIT License.
