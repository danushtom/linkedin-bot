import { PlatformAdapter, PostContent, PostResult } from './base';
import { logger } from '../../utils/logger';

// Placeholder for Instagram adapter
export class InstagramAdapter implements PlatformAdapter {
    async post(content: PostContent, accessToken: string): Promise<PostResult> {
        logger.warn('Instagram adapter not implemented yet');
        return {
            success: false,
            error: 'Instagram integration not implemented',
        };
    }

    async getAnalytics(postId: string, accessToken: string): Promise<any> {
        throw new Error('Instagram analytics not implemented');
    }
}

export const instagramAdapter = new InstagramAdapter();
