import { PlatformAdapter, PostContent, PostResult } from './adapters/base';
import { linkedInAdapter } from './adapters/linkedin';
import { twitterAdapter } from './adapters/twitter';
import { instagramAdapter } from './adapters/instagram';
import { logger } from '../utils/logger';
import { AppError } from '../utils/errorHandler';

export class PostService {
    private adapters: Map<string, PlatformAdapter>;

    constructor() {
        this.adapters = new Map([
            ['linkedin', linkedInAdapter],
            ['twitter', twitterAdapter],
            ['instagram', instagramAdapter],
        ]);
    }

    /**
     * Universal post method - routes to appropriate platform adapter
     */
    async post(
        platform: string,
        content: PostContent,
        accessToken: string
    ): Promise<PostResult> {
        const adapter = this.adapters.get(platform.toLowerCase());

        if (!adapter) {
            logger.error(`Unsupported platform: ${platform}`);
            throw new AppError(`Platform ${platform} is not supported`, 400);
        }

        logger.info(`Posting to ${platform}...`);
        const result = await adapter.post(content, accessToken);

        if (result.success) {
            logger.info(`Successfully posted to ${platform}: ${result.platformPostId}`);
        } else {
            logger.error(`Failed to post to ${platform}: ${result.error}`);
        }

        return result;
    }

    /**
     * Get analytics for a post
     */
    async getAnalytics(
        platform: string,
        postId: string,
        accessToken: string
    ): Promise<any> {
        const adapter = this.adapters.get(platform.toLowerCase());

        if (!adapter || !adapter.getAnalytics) {
            throw new AppError(`Analytics not supported for platform: ${platform}`, 400);
        }

        return await adapter.getAnalytics(postId, accessToken);
    }

    /**
     * Check if a platform is supported
     */
    isPlatformSupported(platform: string): boolean {
        return this.adapters.has(platform.toLowerCase());
    }

    /**
     * Get list of supported platforms
     */
    getSupportedPlatforms(): string[] {
        return Array.from(this.adapters.keys());
    }
}

export const postService = new PostService();
