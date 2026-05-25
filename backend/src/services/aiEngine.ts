import OpenAI from 'openai';
import { config } from '../config';
import { logger } from '../utils/logger';
import { AppError } from '../utils/errorHandler';

const openai = new OpenAI({
    apiKey: config.openai.apiKey,
});

export interface TopicGenerationParams {
    bucket: string;
    count?: number;
}

export interface OutlineGenerationParams {
    topic: string;
    bucket: string;
}

export interface PostGenerationParams {
    topic: string;
    outline: string[];
    templateType: string;
    tone?: string;
    audience?: string;
}

export class AIEngine {
    private model: string;
    private maxTokens: number;

    constructor() {
        this.model = config.openai.model;
        this.maxTokens = config.openai.maxTokens;
    }

    /**
     * Generate topic ideas for a content bucket
     */
    async generateTopics(params: TopicGenerationParams): Promise<string[]> {
        const { bucket, count = 10 } = params;

        const prompt = `Generate ${count} content ideas for the bucket: "${bucket}".
Keep each idea under 12 words.
Return only the topic ideas, one per line, without numbering.`;

        try {
            const response = await openai.chat.completions.create({
                model: this.model,
                messages: [
                    {
                        role: 'system',
                        content: 'You are a content strategist helping generate engaging LinkedIn post topics.',
                    },
                    {
                        role: 'user',
                        content: prompt,
                    },
                ],
                max_tokens: 500,
                temperature: 0.8,
            });

            const content = response.choices[0]?.message?.content || '';
            const topics = content
                .split('\n')
                .filter((line) => line.trim().length > 0)
                .map((line) => line.replace(/^[-•*]\s*/, '').trim());

            logger.info(`Generated ${topics.length} topics for bucket: ${bucket}`);
            return topics;
        } catch (error) {
            logger.error('Error generating topics:', error);
            throw new AppError('Failed to generate topics', 500);
        }
    }

    /**
     * Generate bullet outline for a topic
     */
    async generateOutline(params: OutlineGenerationParams): Promise<string[]> {
        const { topic, bucket } = params;

        const prompt = `Convert this topic into short bullet points.
Topic: "${topic}"
Category: "${bucket}"
Keep it under 80 tokens.
Return only the bullet points, one per line.`;

        try {
            const response = await openai.chat.completions.create({
                model: this.model,
                messages: [
                    {
                        role: 'system',
                        content: 'You are a content strategist creating concise outlines for LinkedIn posts.',
                    },
                    {
                        role: 'user',
                        content: prompt,
                    },
                ],
                max_tokens: 200,
                temperature: 0.7,
            });

            const content = response.choices[0]?.message?.content || '';
            const outline = content
                .split('\n')
                .filter((line) => line.trim().length > 0)
                .map((line) => line.replace(/^[-•*]\s*/, '').trim());

            logger.info(`Generated outline for topic: ${topic}`);
            return outline;
        } catch (error) {
            logger.error('Error generating outline:', error);
            throw new AppError('Failed to generate outline', 500);
        }
    }

    /**
     * Generate final post from outline and template
     */
    async generatePost(params: PostGenerationParams): Promise<string> {
        const {
            topic,
            outline,
            templateType,
            tone = config.content.defaultTone,
            audience = config.content.defaultAudience,
        } = params;

        const templateInstructions = this.getTemplateInstructions(templateType);

        const prompt = `Using the ${templateType} template, write a LinkedIn-style post.

Topic: "${topic}"

Content outline:
${outline.map((point) => `- ${point}`).join('\n')}

Template structure: ${templateInstructions}

Tone: ${tone}
Audience: ${audience}

Requirements:
- Make it engaging and authentic
- Use emojis sparingly (1-3 max)
- Keep it under 1300 characters
- End with a question or CTA to drive engagement
- Use line breaks for readability

Write the complete post now:`;

        try {
            const response = await openai.chat.completions.create({
                model: this.model,
                messages: [
                    {
                        role: 'system',
                        content: 'You are an expert LinkedIn content creator who writes engaging, authentic posts that drive engagement.',
                    },
                    {
                        role: 'user',
                        content: prompt,
                    },
                ],
                max_tokens: this.maxTokens,
                temperature: 0.7,
            });

            const post = response.choices[0]?.message?.content || '';
            logger.info(`Generated final post for topic: ${topic}`);
            return post.trim();
        } catch (error) {
            logger.error('Error generating post:', error);
            throw new AppError('Failed to generate post', 500);
        }
    }

    /**
     * Refine an existing post
     */
    async refinePost(originalPost: string, instructions: string): Promise<string> {
        const prompt = `Refine this LinkedIn post based on the following instructions:

Original post:
${originalPost}

Instructions: ${instructions}

Return only the refined post:`;

        try {
            const response = await openai.chat.completions.create({
                model: this.model,
                messages: [
                    {
                        role: 'system',
                        content: 'You are an expert content editor for LinkedIn posts.',
                    },
                    {
                        role: 'user',
                        content: prompt,
                    },
                ],
                max_tokens: this.maxTokens,
                temperature: 0.6,
            });

            const refinedPost = response.choices[0]?.message?.content || '';
            logger.info('Post refined successfully');
            return refinedPost.trim();
        } catch (error) {
            logger.error('Error refining post:', error);
            throw new AppError('Failed to refine post', 500);
        }
    }

    /**
     * Get template-specific instructions
     */
    private getTemplateInstructions(templateType: string): string {
        const templates: Record<string, string> = {
            hook_value_cta: 'HOOK (short + bold) → VALUE (1-2 sentences) → BULLET POINTS (3-5 items) → CTA (question)',
            story_format: 'HOOK (relatable moment) → STORY (4-6 sentences) → LESSON (takeaway) → CTA (ask for experience)',
            list_format: 'HOOK → NUMBERED LIST (3-5 items with explanations) → CTA',
        };

        return templates[templateType] || templates.hook_value_cta;
    }
}

export const aiEngine = new AIEngine();
