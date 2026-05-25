export interface PostContent {
    text: string;
    mediaUrls?: string[];
    hashtags?: string[];
}

export interface PostResult {
    success: boolean;
    platformPostId?: string;
    error?: string;
}

export interface PlatformAdapter {
    post(content: PostContent, accessToken: string): Promise<PostResult>;
    getAnalytics?(postId: string, accessToken: string): Promise<any>;
}
