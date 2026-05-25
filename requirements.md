🚀 Product Overview
This application is an automation and content scheduling platform that allows a user to create content once and automatically schedule it to be posted on platforms like LinkedIn (with future expansion to additional platforms like X, Medium, Instagram, and GitHub).
It includes content storage, scheduling, automated posting, status tracking, and handling of failures.
This MVP is built as a backend-first system with a simple API that supports a lightweight UI.
📌 Core MVP Features
Below are the confirmed features included in the MVP:
1️⃣ Create Scheduled Posts
Allows the user to create a post with:
Content
Platform selection (currently: LinkedIn)
Scheduled date and time
🧠 The post is stored in MongoDB, waiting to be triggered.
2️⃣ Content Storage System
All posts are stored in MongoDB with metadata:
content (text)
platform
scheduledAt (timestamp)
status (PENDING / SENT / FAILED)
attempts
API response logs
This enables analytics and history tracking later.
3️⃣ Automated Scheduler Service
A background job runs every minute and checks:
"Are there posts whose scheduled time has arrived?"
If yes, they're queued to be posted.
This means the bot works even when the UI/browser isn’t open.
4️⃣ LinkedIn Posting Integration
Posts are automatically published to LinkedIn using the official API.
The system handles:
Authentication header formatting
Payload format for LinkedIn’s ugcPosts API
API error handling
Later expandability: images, documents, carousel, hashtags auto-detection.
5️⃣ Status Tracking & Update
Each post moves through three possible states:
Status	Meaning
PENDING	Waiting to be posted
SENT	Successfully posted and confirmed
FAILED	Post attempted but API returned error
This state is visible in the UI, API response, and database.
6️⃣ Automatic Retry Logic (Basic version)
If a post fails (ex: network error or invalid token), the system:
Marks the post as FAILED
Stores the reason
(Future versions: retry rules — e.g., retry 3 times before failing)
7️⃣ View All Scheduled and Completed Posts
The API provides a full list of posts sorted by upcoming schedule time.
This will be used by the UI to display:
Upcoming posts
Completed posts
Failed posts
Their scheduled time
Platform
Status
8️⃣ Simple UI Support Mode
The backend exposes a clean REST API so the frontend can:
Submit new scheduled content
Fetch all content
Display schedule visually
The frontend (Gemini task) will use APIs:
Action	Method	Endpoint
Create Post	POST	/api/posts
Get All Posts	GET	/api/posts
🔧 Technical Features Included
These are invisible to end users but part of the product:
A. Modular Platform Architecture
The system is built so each platform has its own module:
platform/
 └── linkedin.js
Later, a new file like:
twitter.js
instagram.js
github.js
…can be added with zero impact to existing logic.
B. Central Post Execution Service
A single backend logic:
“Take post → identify platform → execute posting handler.”
This future-proofs the architecture.
C. Environment-Based Config
API keys, tokens, DB connection, etc., are stored in .env.
This allows clean deployment on:
EC2
Render
Vercel backend
Docker
D. Background Workers via Cron
A cron-based scheduler runs continuously in Node.
Later you can upgrade to:
Redis queue
BullMQ
Worker scaling
📍 MVP Limitations (Intentional)
These are intentionally not included yet to keep the MVP focused:
❌ Token auto-refresh
❌ Hashtag intelligence
❌ AI content rewriting
❌ Image / media posting
❌ Multi-user authentication
❌ Drag-drop content calendar UI
❌ Analytics dashboard
These become V2–V4 upgrades.
🧭 Next Steps Roadmap (After MVP)
Upgrade	Value
Twitter/X integration	Multi-platform posting
Media support (images/carousels)	Higher engagement
Token refresh automation	Fully autonomous posting
Queue system + retry rules	Reliability
Content calendar UI	Better user control
AI writing assistant	Auto-generated content
Engagement automation	Auto-comments, DM sequences
Analytics dashboard	Performance insights
🎯 Summary
This MVP:
Works independently without UI required to stay open
Can run permanently on a server
Supports scheduling + automated delivery
Stores full post lifecycle
Is expandable and modular
Is production-ready for a single user workflow