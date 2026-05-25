# LinkedIn Daily Poster - Architecture Overview

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER / FRONTEND                          │
│                    (React / API Calls)                           │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ REST API
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                      EXPRESS API SERVER                          │
│                    (src/app.ts, src/index.ts)                    │
│                                                                   │
│  Routes:                                                          │
│  ├─ /api/linkedin-daily-poster/*  ⭐ Main Bot Routes            │
│  ├─ /api/drafts/*                                                │
│  ├─ /api/bots/*                                                  │
│  └─ /api/schedules/*                                             │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌──────────────┐   ┌──────────────────┐   ┌──────────────┐
│              │   │                  │   │              │
│ CONTROLLERS  │   │   AI ENGINE      │   │ POST SERVICE │
│              │   │                  │   │              │
│ - LinkedIn   │   │ - generateTopics │   │ - Universal  │
│   Daily      │   │ - generateOutline│   │   Posting    │
│   Poster     │   │ - generatePost   │   │ - Platform   │
│ - Drafts     │   │ - refinePost     │   │   Adapters   │
│ - Bots       │   │                  │   │              │
│ - Schedules  │   │ (OpenAI GPT-4o)  │   │ - LinkedIn   │
│              │   │                  │   │ - Twitter    │
└──────┬───────┘   └────────┬─────────┘   └──────┬───────┘
       │                    │                    │
       │                    │                    │
       └────────────────────┼────────────────────┘
                            │
                            ▼
                   ┌─────────────────┐
                   │                 │
                   │  PRISMA ORM     │
                   │                 │
                   └────────┬────────┘
                            │
                            ▼
                   ┌─────────────────┐
                   │                 │
                   │    MONGODB      │
                   │                 │
                   │  Collections:   │
                   │  - bots         │
                   │  - drafts       │
                   │  - topics       │
                   │  - buckets      │
                   │  - templates    │
                   │  - schedules    │
                   │  - analytics    │
                   │                 │
                   └─────────────────┘


┌─────────────────────────────────────────────────────────────────┐
│                    BACKGROUND WORKERS                            │
│                                                                   │
│  ┌──────────────────────┐        ┌──────────────────────┐       │
│  │  SCHEDULER WORKER    │        │   BULLMQ WORKERS     │       │
│  │  (Cron-based)        │        │   (Queue Processing) │       │
│  │                      │        │                      │       │
│  │ - Every minute:      │        │ - Content Gen Queue  │       │
│  │   Check scheduled    │        │ - Post Publish Queue │       │
│  │   posts              │        │ - Analytics Queue    │       │
│  │                      │        │                      │       │
│  │ - Daily at 00:00:    │        │                      │       │
│  │   Generate content   │        │                      │       │
│  │   for all bots       │        │                      │       │
│  │                      │        │                      │       │
│  └──────────┬───────────┘        └──────────┬───────────┘       │
│             │                               │                   │
│             └───────────────┬───────────────┘                   │
│                             │                                   │
│                             ▼                                   │
│                    ┌─────────────────┐                          │
│                    │                 │                          │
│                    │     REDIS       │                          │
│                    │  (Job Queue)    │                          │
│                    │                 │                          │
│                    └─────────────────┘                          │
└─────────────────────────────────────────────────────────────────┘
```

## 🔄 LinkedIn Daily Poster Workflow

```
┌─────────────────────────────────────────────────────────────────┐
│                    6-STEP CONTENT GENERATION                     │
└─────────────────────────────────────────────────────────────────┘

STEP 1: Content Buckets (Pre-defined)
┌──────────────────────────────────────────────────────────────┐
│ tech_insight │ learning_story │ career_advice │ tools_tutorial│
│ opinion_piece │ motivation                                    │
└──────────────────────────────────────────────────────────────┘
                            │
                            ▼
STEP 2: Templates (Pre-defined)
┌──────────────────────────────────────────────────────────────┐
│ hook_value_cta │ story_format │ list_format                  │
└──────────────────────────────────────────────────────────────┘
                            │
                            ▼
STEP 3: Topic Generation (AI - Lightweight)
┌──────────────────────────────────────────────────────────────┐
│ Input:  "Generate 10 topics for 'career_advice'"             │
│ Output: ["Why consistency beats motivation", ...]            │
│ Cost:   ~500 tokens (cheap)                                  │
└──────────────────────────────────────────────────────────────┘
                            │
                            ▼
STEP 4: Outline Generation (AI - Cheap)
┌──────────────────────────────────────────────────────────────┐
│ Input:  Topic + Bucket                                       │
│ Output: ["Motivation fades", "Systems sustain", ...]         │
│ Cost:   ~200 tokens (very cheap)                             │
└──────────────────────────────────────────────────────────────┘
                            │
                            ▼
STEP 5: Final Post Generation (AI - Main)
┌──────────────────────────────────────────────────────────────┐
│ Input:  Topic + Outline + Template + Tone                    │
│ Output: Full LinkedIn post (1300 chars)                      │
│ Cost:   ~1000 tokens (main cost)                             │
└──────────────────────────────────────────────────────────────┘
                            │
                            ▼
STEP 6: Store & Version
┌──────────────────────────────────────────────────────────────┐
│ Save to MongoDB as Draft:                                    │
│ - bucket, topic, outline, finalPost                          │
│ - status: "draft"                                            │
│ - createdAt, scheduledFor                                    │
└──────────────────────────────────────────────────────────────┘
                            │
                            ▼
                    ┌───────────────┐
                    │  READY TO     │
                    │  PUBLISH!     │
                    └───────────────┘
```

## 📊 Data Flow

```
USER REQUEST
    │
    ▼
┌─────────────────────────────────────┐
│ POST /linkedin-daily-poster/        │
│      post/generate-complete         │
│                                     │
│ Body: {                             │
│   bucket: "career_advice",          │
│   templateType: "list_format"       │
│ }                                   │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ LinkedInDailyPosterController       │
│ .generateCompletePost()             │
└──────────────┬──────────────────────┘
               │
               ├──► aiEngine.generateTopics()
               │    └─► OpenAI API
               │        └─► Returns: ["Topic 1", ...]
               │
               ├──► aiEngine.generateOutline()
               │    └─► OpenAI API
               │        └─► Returns: ["Point 1", "Point 2", ...]
               │
               ├──► aiEngine.generatePost()
               │    └─► OpenAI API
               │        └─► Returns: "Full LinkedIn post..."
               │
               ├──► prisma.bot.findFirst()
               │    └─► MongoDB
               │        └─► Returns: Bot config
               │
               └──► prisma.draft.create()
                    └─► MongoDB
                        └─► Saves draft
                             │
                             ▼
                    ┌────────────────┐
                    │  RESPONSE      │
                    │  {             │
                    │    draft: {...}│
                    │  }             │
                    └────────────────┘
```

## 🔐 Platform Adapter Pattern

```
┌─────────────────────────────────────────────────────────────┐
│                    POST SERVICE                              │
│                  (Universal Interface)                       │
│                                                              │
│  postService.post(platform, content, accessToken)           │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ Routes to appropriate adapter
                         │
        ┌────────────────┼────────────────┐
        │                │                │
        ▼                ▼                ▼
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│   LinkedIn   │ │   Twitter    │ │  Instagram   │
│   Adapter    │ │   Adapter    │ │   Adapter    │
│              │ │              │ │              │
│ - post()     │ │ - post()     │ │ - post()     │
│ - getProfile │ │ - tweet()    │ │ - share()    │
│ - analytics  │ │ - retweet()  │ │ - story()    │
└──────┬───────┘ └──────┬───────┘ └──────┬───────┘
       │                │                │
       ▼                ▼                ▼
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│  LinkedIn    │ │  Twitter     │ │  Instagram   │
│  API         │ │  API         │ │  API         │
│  (ugcPosts)  │ │  (v2)        │ │  (Graph)     │
└──────────────┘ └──────────────┘ └──────────────┘
```

## 🎯 Automated Daily Flow

```
TIME: 00:00 (Daily)
    │
    ▼
┌─────────────────────────────────────┐
│ Scheduler Worker (Cron)             │
│ schedulerService                    │
│  .generateContentForAllBots()       │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ Find all enabled bots               │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ For each bot:                       │
│ contentQueue.add('generate-content')│
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ BullMQ Worker picks up job          │
│ schedulerService                    │
│  .runContentGenerationCycle()       │
└──────────────┬──────────────────────┘
               │
               ├──► Get schedule (bucket rotation)
               ├──► Pick current bucket
               ├──► Get/Generate topic
               ├──► Generate outline
               ├──► Generate final post
               ├──► Save as draft
               ├──► Calculate scheduled time
               └──► Queue for publishing
                    │
                    ▼
TIME: 09:30 (Scheduled)
    │
    ▼
┌─────────────────────────────────────┐
│ postQueue.add('publish-post')       │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ Post Worker                         │
│ - Get draft                         │
│ - Get bot credentials               │
│ - Call postService.post()           │
│ - Update draft status               │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ LinkedIn API                        │
│ POST /ugcPosts                      │
└──────────────┬──────────────────────┘
               │
               ▼
        ✅ POSTED!
```

## 🗄️ Database Schema

```
┌──────────────────────────────────────────────────────────────┐
│                         MONGODB                               │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  bots                          drafts                         │
│  ├─ id                         ├─ id                          │
│  ├─ botId                      ├─ botId (ref)                 │
│  ├─ platform                   ├─ bucket                      │
│  ├─ status                     ├─ topic                       │
│  ├─ tone                       ├─ outline[]                   │
│  ├─ accessToken                ├─ finalPost                   │
│  └─ refreshToken               ├─ status                      │
│                                ├─ scheduledFor                │
│  content_buckets               └─ platformPostId              │
│  ├─ id                                                        │
│  ├─ bucket                     topics                         │
│  └─ description                ├─ id                          │
│                                ├─ bucket                      │
│  templates                     ├─ topic                       │
│  ├─ id                         ├─ outline[]                   │
│  ├─ bucketId (ref)             └─ used                        │
│  ├─ type                                                      │
│  ├─ structure                  schedules                      │
│  └─ variables[]                ├─ id                          │
│                                ├─ botId                       │
│  analytics                     ├─ frequency                   │
│  ├─ id                         ├─ time                        │
│  ├─ botId (ref)                ├─ bucketRotation[]            │
│  ├─ postId                     └─ currentIndex                │
│  ├─ impressions                                               │
│  ├─ likes                                                     │
│  ├─ comments                                                  │
│  └─ shares                                                    │
│                                                               │
└──────────────────────────────────────────────────────────────┘
```

---

This architecture provides:
- ✅ Scalability (add more bots, platforms)
- ✅ Reliability (queue system, retry logic)
- ✅ Cost-efficiency (staged AI generation)
- ✅ Flexibility (modular adapters)
- ✅ Automation (cron + queues)
