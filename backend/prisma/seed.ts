import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Seeding database...');

    // Create content buckets
    const buckets = [
        {
            bucket: 'tech_insight',
            description: 'Technology trends, insights, and analysis',
        },
        {
            bucket: 'learning_story',
            description: 'Personal learning journeys and growth stories',
        },
        {
            bucket: 'career_advice',
            description: 'Career tips, advice, and professional development',
        },
        {
            bucket: 'tools_tutorial',
            description: 'Tools, frameworks, and tutorials',
        },
        {
            bucket: 'opinion_piece',
            description: 'Thought leadership and opinions',
        },
        {
            bucket: 'motivation',
            description: 'Motivational content and brand voice',
        },
    ];

    console.log('Creating content buckets...');
    for (const bucket of buckets) {
        await prisma.contentBucket.upsert({
            where: { bucket: bucket.bucket },
            update: {},
            create: bucket,
        });
    }

    // Create templates for each bucket
    const templates = [
        {
            bucketName: 'tech_insight',
            type: 'hook_value_cta',
            name: 'Tech Insight - Hook Value CTA',
            structure: 'HOOK (short + bold) → VALUE (1-2 sentences) → BULLET POINTS (3-5 items) → CTA (question)',
            variables: ['hook', 'value', 'points', 'cta'],
        },
        {
            bucketName: 'learning_story',
            type: 'story_format',
            name: 'Learning Story',
            structure: 'HOOK (relatable moment) → STORY (4-6 sentences) → LESSON (takeaway) → CTA (ask for experience)',
            variables: ['hook', 'story', 'lesson', 'cta'],
        },
        {
            bucketName: 'career_advice',
            type: 'list_format',
            name: 'Career Tips List',
            structure: 'HOOK → NUMBERED LIST (3-5 items with explanations) → CTA',
            variables: ['hook', 'list_items', 'cta'],
        },
        {
            bucketName: 'tools_tutorial',
            type: 'hook_value_cta',
            name: 'Tools Tutorial',
            structure: 'HOOK → TOOL INTRODUCTION → BENEFITS/FEATURES → HOW TO USE → CTA',
            variables: ['tool_name', 'benefits', 'usage', 'cta'],
        },
        {
            bucketName: 'opinion_piece',
            type: 'story_format',
            name: 'Opinion Piece',
            structure: 'BOLD STATEMENT → REASONING → EXAMPLES → CONCLUSION → CTA',
            variables: ['statement', 'reasoning', 'examples', 'cta'],
        },
        {
            bucketName: 'motivation',
            type: 'list_format',
            name: 'Motivational List',
            structure: 'INSPIRING HOOK → KEY POINTS → ACTIONABLE TAKEAWAY → CTA',
            variables: ['hook', 'points', 'takeaway', 'cta'],
        },
    ];

    console.log('Creating templates...');
    for (const template of templates) {
        const bucket = await prisma.contentBucket.findUnique({
            where: { bucket: template.bucketName },
        });

        if (bucket) {
            await prisma.template.create({
                data: {
                    bucketId: bucket.id,
                    type: template.type,
                    name: template.name,
                    structure: template.structure,
                    variables: template.variables,
                },
            });
        }
    }

    // Create a sample bot (you'll need to add real credentials)
    console.log('Creating sample bot...');
    const sampleBot = await prisma.bot.upsert({
        where: { botId: 'linkedin_personal' },
        update: {},
        create: {
            botId: 'linkedin_personal',
            platform: 'linkedin',
            status: 'disabled', // Disabled by default until credentials are added
            tone: 'professional_friendly',
            aiModel: 'gpt-4o-mini',
        },
    });

    // Create a schedule for the sample bot
    console.log('Creating sample schedule...');
    await prisma.schedule.upsert({
        where: { botId: 'linkedin_personal' },
        update: {},
        create: {
            botId: 'linkedin_personal',
            frequency: 'daily',
            time: '09:30',
            timezone: 'UTC',
            daysOfWeek: [1, 2, 3, 4, 5], // Weekdays
            bucketRotation: [
                'tech_insight',
                'learning_story',
                'career_advice',
                'tools_tutorial',
                'opinion_piece',
                'motivation',
            ],
            currentIndex: 0,
            enabled: false, // Disabled by default
        },
    });

    console.log('✅ Seeding completed successfully!');
    console.log('\n📝 Next steps:');
    console.log('1. Add your LinkedIn access token to the bot');
    console.log('2. Enable the bot: PATCH /api/bots/:id with status: "enabled"');
    console.log('3. Enable the schedule in the database or via API');
    console.log('4. Start the scheduler worker: npm run worker');
}

main()
    .catch((e) => {
        console.error('❌ Seeding failed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
