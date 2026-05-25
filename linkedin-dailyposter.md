STEP 1 — Define Your Content Buckets

Your bot shouldn’t randomly post.
It should rotate through clear themes, so your audience starts recognizing your voice.

Suggested buckets:

Tech & AI Insights

Learning Journey / Personal Growth

Career Tips & Advice

Tools, Frameworks & Tutorials

Opinions & Thought Leadership

Motivation / Brand Voice Content

Store this list in DB:

{
  buckets: [
    "tech_insight",
    "learning_story",
    "career_advice",
    "tools_tutorial",
    "opinion_piece",
    "motivation"
  ]
}


💡 Later the scheduler pulls one bucket per day.

STEP 2 — Create Post Structures (Skeleton Templates)

Instead of the AI inventing structure every time, you give it a shape.

Examples:

Template A — Hook → Value → CTA

[HOOK: short + bold]
[1–2 sentences explaining the insight]
[3–5 bullet value points]
[CTA: question to drive comments]


Template B — Story Format

[Hook: relatable moment]
[Short story: 4–6 sentences max]
[Lesson or takeaway]
[CTA: ask reader for their experience]


Template C — List Format

[Hook]
[#1 item + 1–2 lines explanation]
[#2 item…]
[#3 item…]
[CTA]


Store these as templates in DB; each has a type label.

STEP 3 — Create a Topic Generator (Very Lightweight Prompt)

This step saves tokens.

The bot doesn’t say:

“Write a full post.”

It says:

“Give me a list of possible topics based on my buckets.”

Example prompt style:

Generate 10 content ideas for the bucket: "learning_story".
Keep each idea under 12 words.


You store the ideas, not the full posts.

STEP 4 — Generate the Bullet Outline (Cheap Model)

When the bot picks a topic, it asks the model for a short outline like:

Convert this topic into short bullet points.
Topic: "Why consistency beats motivation".
Keep it under 80 tokens.


Result example:

Motivation fades

Systems and habits sustain action

Small wins compound

Stop waiting for “feeling motivated”

This is cheap to produce.

STEP 5 — Final Post Expansion (More Powerful Model)

Now the bot takes:

Bucket category

Topic

Bullet outline

Template format

…and asks the model:

Using Template C (List Format), write a LinkedIn-style post.

Tone: helpful, friendly, confident.
Audience: tech professionals and learners.

Use this content:
- Motivation fades
- Systems and habits sustain action
- Small wins compound
- Stop waiting for motivation


You’re not generating from scratch — you’re transforming.

This keeps cost low and tone consistent.

Output example (not exact wording — just concept):

Motivation gets you started — discipline keeps you moving 🚀

Here’s what I’ve learned:

1️⃣ Motivation fades fast  
It's emotional fuel — and emotions change.

2️⃣ Systems beat moods  
Build habits that work even when you’re tired.

3️⃣ Small wins compound  
You don’t need big jumps — just progress.

4️⃣ Don’t wait to feel ready  
Show up anyway. The momentum will come.

What keeps YOU consistent?
👇

STEP 6 — Store and Version Posts

Every generated post is stored as:

{
  bucket: "motivation",
  topic: "Consistency > Motivation",
  outline: [...],
  final_post: "text content here",
  createdAt: Date.now(),
  status: "draft"
}


Later:

The scheduler picks one.

System logs engagement.

Model adapts topic strategy.