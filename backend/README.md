# LinkedIn Bot Backend

Multi-platform content automation backend with AI-powered content generation using TypeScript, MongoDB, Prisma ORM, and BullMQ.

## 🚀 Features

- **Multi-Platform Support**: LinkedIn (with extensibility for Twitter, Instagram, etc.)
- **AI-Powered Content Generation**: Using OpenAI GPT models
- **Content Buckets & Templates**: Structured content generation with rotating themes
- **Automated Scheduling**: Cron-based scheduler with BullMQ queue system
- **Draft Management**: Create, refine, and schedule posts
- **Analytics Tracking**: Track post performance (when supported by platform)
- **Platform Adapters**: Modular architecture for easy platform integration

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- Redis (for BullMQ)
- OpenAI API key
- LinkedIn OAuth credentials (for posting)

## 🛠️ Installation

1. **Install dependencies**:
```bash
cd backend
npm install
```

2. **Set up environment variables**:
```bash
cp .env.example .env
```

Edit `.env` and fill in your credentials:
- `DATABASE_URL`: MongoDB connection string
- `REDIS_HOST`, `REDIS_PORT`: Redis configuration
- `OPENAI_API_KEY`: Your OpenAI API key
- `LINKEDIN_ACCESS_TOKEN`: LinkedIn OAuth access token

3. **Generate Prisma client**:
```bash
npm run prisma:generate
```

4. **Push database schema**:
```bash
npm run prisma:push
```

## 🏃 Running the Application

### Development Mode

**Start the API server**:
```bash
npm run dev
```

**Start the scheduler worker** (in a separate terminal):
```bash
npm run worker
```

### Production Mode

```bash
npm run build
npm start
```

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/           # Configuration files
│   │   ├── index.ts      # Environment config
│   │   ├── database.ts   # Prisma setup
│   │   └── queue.ts      # BullMQ setup
│   ├── controllers/      # Request handlers
│   │   ├── bot.controller.ts
│   │   ├── draft.controller.ts
│   │   └── schedule.controller.ts
│   ├── routes/           # API routes
│   ├── services/         # Business logic
│   │   ├── aiEngine.ts   # AI content generation
│   │   ├── postService.ts # Universal posting service
│   │   ├── scheduler.ts  # Scheduling logic
│   │   └── adapters/     # Platform adapters
│   │       ├── linkedin.ts
│   │       ├── twitter.ts
│   │       └── instagram.ts
│   ├── workers/          # Background workers
│   │   ├── queue.worker.ts      # BullMQ workers
│   │   └── scheduler.worker.ts  # Cron scheduler
│   ├── utils/            # Utilities
│   ├── app.ts            # Express app
│   └── index.ts          # Entry point
├── prisma/
│   └── schema.prisma     # Database schema
└── package.json
```

## 🔌 API Endpoints

### Bots
- `GET /api/bots` - Get all bots
- `GET /api/bots/:id` - Get bot by ID
- `POST /api/bots` - Create new bot
- `PATCH /api/bots/:id` - Update bot
- `DELETE /api/bots/:id` - Delete bot
- `POST /api/bots/:id/toggle` - Toggle bot status

### Drafts
- `GET /api/drafts` - Get all drafts
- `GET /api/drafts/:id` - Get draft by ID
- `POST /api/drafts` - Create new draft
- `PATCH /api/drafts/:id` - Update draft
- `DELETE /api/drafts/:id` - Delete draft
- `POST /api/drafts/:id/refine` - Refine draft with AI
- `POST /api/drafts/:id/publish` - Publish draft immediately

### Schedules
- `GET /api/schedules` - Get all schedules
- `GET /api/schedules/:botId` - Get schedule by bot ID
- `POST /api/schedules` - Create/update schedule
- `DELETE /api/schedules/:botId` - Delete schedule
- `POST /api/schedules/trigger` - Trigger content generation manually

## 🎯 How It Works

### Content Generation Pipeline

1. **Scheduler** picks an enabled bot
2. **Bucket Selection** - Rotates through content buckets (e.g., "career_advice", "tech_insight")
3. **Topic Generation** - AI generates topic ideas for the bucket
4. **Outline Creation** - AI creates bullet points for the topic
5. **Final Post** - AI expands outline into full post using template
6. **Draft Saved** - Post saved with scheduled time
7. **Queue** - Draft queued for publishing at scheduled time
8. **Publishing** - Platform adapter posts to LinkedIn/Twitter/etc.
9. **Analytics** - Performance tracked (if supported)

### Platform Adapter Pattern

All platforms use a universal interface:

```typescript
postService.post(platform, content, accessToken)
```

Under the hood, it routes to the appropriate adapter:
- `LinkedInAdapter`
- `TwitterAdapter`
- `InstagramAdapter`

## 🔐 LinkedIn OAuth Setup

To get a LinkedIn access token:

1. Create a LinkedIn App at [LinkedIn Developers](https://www.linkedin.com/developers/)
2. Add OAuth 2.0 redirect URL
3. Request `w_member_social` permission
4. Use OAuth flow to get access token
5. Add token to `.env` file

## 📊 Database Models

- **Bot**: Bot configurations (platform, credentials, settings)
- **ContentBucket**: Content themes/categories
- **Template**: Post structure templates
- **Topic**: Generated content ideas
- **Draft**: Generated posts (draft/scheduled/posted)
- **Analytics**: Post performance metrics
- **Schedule**: Posting schedule configuration

## 🔄 Background Jobs

### BullMQ Queues

1. **content-generation**: Generates content for bots
2. **post-publishing**: Publishes scheduled posts
3. **analytics-fetch**: Fetches post analytics

### Cron Jobs

- **Every minute**: Check for scheduled posts
- **Daily at 00:00**: Generate content for all bots

## 🐛 Debugging

View Prisma Studio:
```bash
npm run prisma:studio
```

Check logs:
```bash
tail -f logs/combined.log
tail -f logs/error.log
```

## 📝 License

MIT
