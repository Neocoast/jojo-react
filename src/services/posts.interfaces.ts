import type { Tag } from "./tagsApi";

interface PostAuthor {
  id: number
  name: string
  email: string
}

export interface PostData {
  id: number;
  title: string;
  body: string;
  publishedAt: string;
  likesCount: number;
  liked?: boolean;
  commented?: boolean;
  author: PostAuthor;
  tags: Tag[];
}

export interface PostsResponse {
  posts: PostData[]
}

export interface CreatePostPayload {
  title: string;
  body: string;
  tags: string[]
}
