#!/bin/bash

# LinkedIn Daily Poster - Quick Test Script

echo "🧪 Testing LinkedIn Daily Poster Bot"
echo "===================================="
echo ""

BASE_URL="http://localhost:5000/api"

# Test 1: Health Check
echo "1️⃣ Testing API health..."
curl -s "$BASE_URL/health" | jq '.'
echo ""

# Test 2: Get Content Buckets
echo "2️⃣ Getting content buckets..."
curl -s "$BASE_URL/linkedin-daily-poster/buckets" | jq '.data.buckets[] | {bucket: .bucket, description: .description}'
echo ""

# Test 3: Generate Topics
echo "3️⃣ Generating topics for 'career_advice'..."
TOPICS_RESPONSE=$(curl -s -X POST "$BASE_URL/linkedin-daily-poster/topics/generate" \
  -H "Content-Type: application/json" \
  -d '{
    "bucket": "career_advice",
    "count": 3
  }')

echo "$TOPICS_RESPONSE" | jq '.message'
TOPIC_ID=$(echo "$TOPICS_RESPONSE" | jq -r '.data.topics[0].id')
echo "Generated topic ID: $TOPIC_ID"
echo ""

# Test 4: Generate Outline
echo "4️⃣ Generating outline for topic..."
OUTLINE_RESPONSE=$(curl -s -X POST "$BASE_URL/linkedin-daily-poster/outline/generate" \
  -H "Content-Type: application/json" \
  -d "{
    \"topicId\": \"$TOPIC_ID\"
  }")

echo "$OUTLINE_RESPONSE" | jq '.data.topic.outline'
echo ""

# Test 5: Generate Final Post
echo "5️⃣ Generating final post..."
POST_RESPONSE=$(curl -s -X POST "$BASE_URL/linkedin-daily-poster/post/generate" \
  -H "Content-Type: application/json" \
  -d "{
    \"topicId\": \"$TOPIC_ID\",
    \"templateType\": \"list_format\"
  }")

echo "$POST_RESPONSE" | jq '.message'
DRAFT_ID=$(echo "$POST_RESPONSE" | jq -r '.data.draft.id')
echo "Draft ID: $DRAFT_ID"
echo ""

# Test 6: View Draft
echo "6️⃣ Viewing generated draft..."
curl -s "$BASE_URL/drafts/$DRAFT_ID" | jq '.data.post.finalPost'
echo ""

echo "✅ Test complete!"
echo ""
echo "📝 Next steps:"
echo "  - Review the generated post"
echo "  - Add LinkedIn access token to publish"
echo "  - Try the complete workflow: /post/generate-complete"
