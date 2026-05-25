# LinkedIn Daily Poster Bot - User Guide

This guide explains how to use the **LinkedIn Daily Poster** bot that follows the 6-step content generation workflow.

## 📋 The 6-Step Workflow

Based on `linkedin-dailyposter.md`, the bot follows this process:

1. **Define Content Buckets** - Categories like "tech_insight", "career_advice", etc.
2. **Create Post Templates** - Structure templates (Hook→Value→CTA, Story Format, List Format)
3. **Generate Topics** - AI generates topic ideas for each bucket (lightweight, ~12 words)
4. **Generate Outline** - AI creates bullet points for a topic (~80 tokens)
5. **Generate Final Post** - AI expands outline into full LinkedIn post using template
6. **Store and Version** - Save as draft with metadata

## 🚀 Quick Start

### 1. Seed the Database

This creates the 6 content buckets and templates:

```bash
cd backend
npm run prisma:seed
```

**Content Buckets Created:**
- `tech_insight` - Technology trends and insights
- `learning_story` - Personal learning journeys
- `career_advice` - Career tips and professional development
- `tools_tutorial` - Tools, frameworks, and tutorials
- `opinion_piece` - Thought leadership and opinions
- `motivation` - Motivational content

### 2. Add Your OpenAI API Key

Edit `backend/.env`:

```env
OPENAI_API_KEY=sk-your-actual-key-here
```

### 3. Start the Backend

```bash
npm run dev
```

## 📝 API Usage Examples

### Option A: Step-by-Step Workflow

#### STEP 1: View Content Buckets

```bash
curl http://localhost:5000/api/linkedin-daily-poster/buckets
```

#### STEP 3: Generate Topics for a Bucket

```bash
curl -X POST http://localhost:5000/api/linkedin-daily-poster/topics/generate \
  -H "Content-Type: application/json" \
  -d '{
    "bucket": "career_advice",
    "count": 10
  }'
```

**Response:**
```json
{
  "status": "success",
  "message": "Generated 10 topics for career_advice",
  "data": {
    "topics": [
      {
        "id": "...",
        "bucket": "career_advice",
        "topic": "Why consistency beats motivation in career growth",
        "outline": [],
        "used": false
      }
    ]
  }
}
```

#### View Unused Topics

```bash
curl "http://localhost:5000/api/linkedin-daily-poster/topics/unused?bucket=career_advice"
```

#### STEP 4: Generate Outline for a Topic

```bash
curl -X POST http://localhost:5000/api/linkedin-daily-poster/outline/generate \
  -H "Content-Type: application/json" \
  -d '{
    "topicId": "your-topic-id-here"
  }'
```

**Response:**
```json
{
  "status": "success",
  "message": "Outline generated successfully",
  "data": {
    "topic": {
      "id": "...",
      "topic": "Why consistency beats motivation",
      "outline": [
        "Motivation fades",
        "Systems and habits sustain action",
        "Small wins compound",
        "Stop waiting for motivation"
      ]
    }
  }
}
```

#### STEP 5 & 6: Generate Final Post and Save as Draft

```bash
curl -X POST http://localhost:5000/api/linkedin-daily-poster/post/generate \
  -H "Content-Type: application/json" \
  -d '{
    "topicId": "your-topic-id-here",
    "templateType": "list_format",
    "tone": "professional_friendly",
    "audience": "tech professionals and learners"
  }'
```

**Response:**
```json
{
  "status": "success",
  "message": "Post generated and saved as draft",
  "data": {
    "draft": {
      "id": "...",
      "bucket": "career_advice",
      "topic": "Why consistency beats motivation",
      "finalPost": "Motivation gets you started — discipline keeps you moving 🚀\n\nHere's what I've learned:\n\n1️⃣ Motivation fades fast...",
      "status": "draft"
    }
  }
}
```

### Option B: Complete Workflow (All Steps at Once)

Generate everything in one API call:

```bash
curl -X POST http://localhost:5000/api/linkedin-daily-poster/post/generate-complete \
  -H "Content-Type: application/json" \
  -d '{
    "bucket": "tech_insight",
    "templateType": "hook_value_cta",
    "tone": "professional_friendly"
  }'
```

This will:
1. Generate a topic
2. Create an outline
3. Generate the final post
4. Save as draft
5. Return everything

## 📊 View Generated Drafts

```bash
curl http://localhost:5000/api/drafts
```

Filter by status:
```bash
curl "http://localhost:5000/api/drafts?status=draft"
```

## ✏️ Refine a Draft

Use AI to refine an existing draft:

```bash
curl -X POST http://localhost:5000/api/drafts/{draft-id}/refine \
  -H "Content-Type: application/json" \
  -d '{
    "instructions": "Make it more engaging and add 2 emojis"
  }'
```

## 📤 Publish to LinkedIn

### Prerequisites

You need a LinkedIn access token with `w_member_social` permission.

1. Add token to your bot:

```bash
curl -X PATCH http://localhost:5000/api/bots/{bot-id} \
  -H "Content-Type: application/json" \
  -d '{
    "accessToken": "your-linkedin-access-token"
  }'
```

2. Publish a draft:

```bash
curl -X POST http://localhost:5000/api/drafts/{draft-id}/publish
```

## 🤖 Automated Daily Posting

### Set Up Schedule

1. Create a schedule for your LinkedIn bot:

```bash
curl -X POST http://localhost:5000/api/schedules \
  -H "Content-Type: application/json" \
  -d '{
    "botId": "linkedin_daily_poster",
    "frequency": "daily",
    "time": "09:30",
    "timezone": "UTC",
    "daysOfWeek": [1, 2, 3, 4, 5],
    "bucketRotation": [
      "tech_insight",
      "learning_story",
      "career_advice",
      "tools_tutorial",
      "opinion_piece",
      "motivation"
    ],
    "enabled": true
  }'
```

2. Start the scheduler worker:

```bash
npm run worker
```

The bot will now:
- Generate content daily at 00:00
- Rotate through buckets
- Schedule posts for 09:30
- Automatically post at scheduled time

## 📋 Template Types

Choose from these template types when generating posts:

### 1. `hook_value_cta`
**Structure:** HOOK → VALUE → BULLET POINTS → CTA

Best for: Quick insights, tips, lessons

### 2. `story_format`
**Structure:** HOOK → STORY → LESSON → CTA

Best for: Personal experiences, learning journeys

### 3. `list_format`
**Structure:** HOOK → NUMBERED LIST → CTA

Best for: Tips, tools, frameworks

## 🎨 Tone Options

- `professional_friendly` (default)
- `casual_conversational`
- `expert_authoritative`
- `inspiring_motivational`

## 🎯 Example: Complete Daily Workflow

```bash
# 1. Generate a complete post for "career_advice"
curl -X POST http://localhost:5000/api/linkedin-daily-poster/post/generate-complete \
  -H "Content-Type: application/json" \
  -d '{
    "bucket": "career_advice",
    "templateType": "list_format"
  }' > response.json

# 2. Extract draft ID from response
DRAFT_ID=$(cat response.json | jq -r '.data.draft.id')

# 3. Review the post
curl http://localhost:5000/api/drafts/$DRAFT_ID

# 4. Optionally refine it
curl -X POST http://localhost:5000/api/drafts/$DRAFT_ID/refine \
  -H "Content-Type: application/json" \
  -d '{
    "instructions": "Add more specific examples"
  }'

# 5. Publish to LinkedIn
curl -X POST http://localhost:5000/api/drafts/$DRAFT_ID/publish
```

## 🔍 Monitoring

### View All Topics

```bash
curl http://localhost:5000/api/linkedin-daily-poster/topics/unused
```

### View Drafts by Bucket

```bash
curl "http://localhost:5000/api/drafts?bucket=tech_insight"
```

### Check Bot Status

```bash
curl http://localhost:5000/api/bots
```

## 💡 Tips for Best Results

1. **Generate Topics in Batches**: Generate 10-20 topics at once for each bucket
2. **Review Before Publishing**: Always review AI-generated content
3. **Refine as Needed**: Use the refine endpoint to improve posts
4. **Rotate Buckets**: Use different buckets to keep content diverse
5. **Monitor Performance**: Track which buckets perform best (future feature)

## 🐛 Troubleshooting

### "Failed to generate topics"
- Check OpenAI API key in `.env`
- Verify API key has credits
- Check rate limits

### "Topic must have an outline first"
- Generate outline before creating final post
- Or use `/post/generate-complete` endpoint

### "No enabled LinkedIn bot found"
- Create a bot or enable existing one
- Check bot status: `GET /api/bots`

### Posts not publishing
- Verify LinkedIn access token is valid
- Check token has `w_member_social` permission
- Ensure bot status is "enabled"

## 📚 Next Steps

1. **Set up automated scheduling** for daily posts
2. **Add LinkedIn OAuth** for token management
3. **Implement analytics** to track performance
4. **Fine-tune prompts** for better content
5. **Add image generation** for visual posts

## 🔗 Related Endpoints

- **Bots**: `/api/bots`
- **Drafts**: `/api/drafts`
- **Schedules**: `/api/schedules`
- **Health Check**: `/api/health`
