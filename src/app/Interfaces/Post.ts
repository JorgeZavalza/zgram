export interface Post {
    post_id: number,
    post_type: string,
    post_date: string,
    post_description: string,
    attachment_title: string,
    user_id: string,
    post_comments: string[],
    post_likes: number[],
}