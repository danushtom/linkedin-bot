import axios from 'axios';
import { PlatformAdapter, PostContent, PostResult } from './base';
import { logger } from '../../utils/logger';

export class LinkedInAdapter implements PlatformAdapter {
    private readonly API_BASE = 'https://api.linkedin.com/v2';

    /**
     * Post content to LinkedIn
     */
    async post(content: PostContent, accessToken: string): Promise<PostResult> {
        try {
            // First, get the user's profile URN
            const profileUrn = await this.getProfileUrn(accessToken);

            // Prepare the post payload
            const payload = {
                author: profileUrn,
                lifecycleState: 'PUBLISHED',
                specificContent: {
                    'com.linkedin.ugc.ShareContent': {
                        shareCommentary: {
                            text: content.text,
                        },
                        shareMediaCategory: 'NONE',
                    },
                },
                visibility: {
                    'com.linkedin.ugc.MemberNetworkVisibility': 'PUBLIC',
                },
            };

            // Post to LinkedIn
            const response = await axios.post(`${this.API_BASE}/ugcPosts`, payload, {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    'Content-Type': 'application/json',
                    'X-Restli-Protocol-Version': '2.0.0',
                },
            });

            const postId = response.data.id;
            logger.info(`Successfully posted to LinkedIn: ${postId}`);

            return {
                success: true,
                platformPostId: postId,
            };
        } catch (error: any) {
            logger.error('LinkedIn posting error:', error.response?.data || error.message);

            return {
                success: false,
                error: error.response?.data?.message || error.message,
            };
        }
    }

    /**
     * Get user's profile URN
     */
    private async getProfileUrn(accessToken: string): Promise<string> {
        try {
            const response = await axios.get(`${this.API_BASE}/me`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            });

            return `urn:li:person:${response.data.id}`;
        } catch (error: any) {
            logger.error('Error fetching LinkedIn profile:', error.response?.data || error.message);
            throw new Error('Failed to get LinkedIn profile URN');
        }
    }

    /**
     * Get analytics for a post (LinkedIn API v2)
     */
    async getAnalytics(postId: string, accessToken: string): Promise<any> {
        try {
            // Note: LinkedIn analytics API requires additional permissions
            // This is a placeholder for future implementation
            const response = await axios.get(
                `${this.API_BASE}/socialActions/${postId}/statistics`,
                {
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                    },
                }
            );

            return response.data;
        } catch (error: any) {
            logger.error('Error fetching LinkedIn analytics:', error.response?.data || error.message);
            throw new Error('Failed to fetch LinkedIn analytics');
        }
    }

    /**
     * Refresh access token (for future implementation)
     */
    async refreshAccessToken(refreshToken: string): Promise<string> {
        // LinkedIn OAuth token refresh logic
        // This requires LinkedIn OAuth app credentials
        throw new Error('Token refresh not implemented yet');
    }
}

export const linkedInAdapter = new LinkedInAdapter();
