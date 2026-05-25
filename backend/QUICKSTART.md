# Quick Start Guide

## 🚀 Getting Started with LinkedIn Bot Backend

### Step 1: Prerequisites

Make sure you have:
- ✅ Node.js v18+ installed
- ✅ MongoDB running (local or cloud)
- ✅ Redis running (local or cloud)
- ✅ OpenAI API key
- ✅ LinkedIn OAuth access token (optional for testing)

### Step 2: Install Dependencies

```bash
cd backend
npm install
```

### Step 3: Configure Environment

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Edit `.env` and update these critical values:

```env
# Database - Update with your MongoDB connection string
DATABASE_URL="mongodb://localhost:27017/linkedin-bot"

# Redis - Update if not using local Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# OpenAI - REQUIRED for content generation
OPENAI_API_KEY=sk-your-actual-openai-key-here

# LinkedIn - Add when you have OAuth token
LINKEDIN_ACCESS_TOKEN=your-linkedin-token-here
```

### Step 4: Set Up Database

Generate Prisma client:
```bash
npm run prisma:generate
```

Push schema to MongoDB:
```bash
npm run prisma:push
```

Seed initial data (content buckets, templates):
```bash
npm run prisma:seed
```

### Step 5: Start the Application

**Terminal 1 - API Server:**
```bash
npm run dev
```

**Terminal 2 - Scheduler Worker:**
```bash
npm run worker
```

The API will be available at: `http://localhost:5000`

### Step 6: Test the API

**Health check:**
```bash
curl http://localhost:5000/api/health
```

**Get all bots:**
```bash
curl http://localhost:5000/api/bots
```

**Get content buckets (via Prisma Studio):**
```bash
npm run prisma:studio
```

## 📝 Next Steps

### 1. Add LinkedIn Credentials

Update your bot with LinkedIn access token:

```bash
curl -X PATCH http://localhost:5000/api/bots/{bot-id} \
  -H "Content-Type: application/json" \
  -d '{
    "accessToken": "your-linkedin-access-token",
    "status": "enabled"
  }'
```

### 2. Enable the Schedule

The schedule is created but disabled by default. Enable it via Prisma Studio or directly in MongoDB.

### 3. Trigger Content Generation

Manually trigger content generation:

```bash
curl -X POST http://localhost:5000/api/schedules/trigger \
  -H "Content-Type: application/json" \
  -d '{
    "botId": "linkedin_personal"
  }'
```

### 4. Create a Manual Draft

```bash
curl -X POST http://localhost:5000/api/drafts \
  -H "Content-Type: application/json" \
  -d '{
    "botId": "{bot-database-id}",
    "finalPost": "This is my first LinkedIn post! 🚀",
    "scheduledFor": "2025-12-06T10:00:00Z"
  }'
```

### 5. Publish a Draft Immediately

```bash
curl -X POST http://localhost:5000/api/drafts/{draft-id}/publish
```

## 🔧 Troubleshooting

### MongoDB Connection Issues

If you see connection errors:
1. Make sure MongoDB is running: `mongod` or check your cloud instance
2. Verify connection string in `.env`
3. Check network/firewall settings

### Redis Connection Issues

If BullMQ fails:
1. Make sure Redis is running: `redis-server`
2. Test connection: `redis-cli ping` (should return PONG)
3. Verify Redis host/port in `.env`

### OpenAI API Errors

If content generation fails:
1. Verify API key is correct
2. Check OpenAI account has credits
3. Review rate limits

### LinkedIn Posting Errors

If posts fail:
1. Verify access token is valid
2. Check token has `w_member_social` permission
3. Token may have expired (LinkedIn tokens expire in 60 days)

## 📊 Monitoring

### View Logs

```bash
# All logs
tail -f logs/combined.log

# Errors only
tail -f logs/error.log
```

### View Database

```bash
npm run prisma:studio
```

Opens Prisma Studio at `http://localhost:5555`

### Check Queue Status

You can monitor BullMQ queues using a tool like [Bull Board](https://github.com/felixmosh/bull-board) (optional).

## 🎯 Common Workflows

### Daily Content Generation Flow

1. Scheduler runs at 00:00 daily
2. Generates content for all enabled bots
3. Creates drafts with scheduled times
4. Posts are queued for publishing
5. At scheduled time, posts are published
6. Analytics are fetched (if supported)

### Manual Content Creation Flow

1. Create draft via API
2. Optionally refine with AI
3. Schedule or publish immediately
4. Monitor status in database

## 🔐 Getting LinkedIn OAuth Token

### Development/Testing

For quick testing, use LinkedIn's OAuth Playground:
1. Go to [LinkedIn Developers](https://www.linkedin.com/developers/)
2. Create an app
3. Request `w_member_social` scope
4. Use OAuth 2.0 flow to get access token

### Production

Implement full OAuth flow:
1. User clicks "Connect LinkedIn"
2. Redirect to LinkedIn OAuth
3. Handle callback
4. Store access token and refresh token
5. Implement token refresh logic

## 📚 API Documentation

Full API documentation is available in the main README.md

## 🆘 Need Help?

- Check logs: `logs/combined.log` and `logs/error.log`
- Use Prisma Studio to inspect database
- Review error messages in API responses
- Ensure all environment variables are set correctly
