import dotenv from 'dotenv';

dotenv.config();

export const config = {
    env: process.env.NODE_ENV || 'development',
    port: parseInt(process.env.PORT || '5000', 10),

    database: {
        url: process.env.DATABASE_URL || 'mongodb://localhost:27017/linkedin-bot',
    },

    redis: {
        host: process.env.REDIS_HOST || 'localhost',
        port: parseInt(process.env.REDIS_PORT || '6379', 10),
        password: process.env.REDIS_PASSWORD || undefined,
    },

    openai: {
        apiKey: process.env.OPENAI_API_KEY || '',
        model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
        maxTokens: parseInt(process.env.OPENAI_MAX_TOKENS || '1000', 10),
    },

    linkedin: {
        clientId: process.env.LINKEDIN_CLIENT_ID || '',
        clientSecret: process.env.LINKEDIN_CLIENT_SECRET || '',
        redirectUri: process.env.LINKEDIN_REDIRECT_URI || '',
        accessToken: process.env.LINKEDIN_ACCESS_TOKEN || '',
    },

    jwt: {
        secret: process.env.JWT_SECRET || 'your_jwt_secret',
    },

    scheduler: {
        enabled: process.env.SCHEDULER_ENABLED === 'true',
        intervalMinutes: parseInt(process.env.SCHEDULER_INTERVAL_MINUTES || '1', 10),
    },

    ai: {
        useCache: process.env.AI_USE_CACHE === 'true',
        maxCostPerMonth: parseInt(process.env.AI_MAX_COST_PER_MONTH || '2000', 10),
        provider: process.env.AI_PROVIDER || 'openai',
    },

    content: {
        defaultTone: process.env.DEFAULT_TONE || 'professional_friendly',
        defaultAudience: process.env.DEFAULT_AUDIENCE || 'tech professionals and learners',
    },
};
