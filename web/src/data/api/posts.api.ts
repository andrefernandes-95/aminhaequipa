import { createCrudApi, createCrudHooks } from '../crud/crud.factory';

export interface Post {
  id: number;
  title: string;
  slug: string;
  body: string;
  description: string;
  coverImage: string;
  postCategoryId: number;
  published: boolean;
  publishedAt: string;
}

export interface CreatePostDto extends Partial<Post> {}

export interface UpdatePostDto {}

export const postsApi = createCrudApi<CreatePostDto, UpdatePostDto, Post>('/posts');

export const postsHooks = createCrudHooks('posts', postsApi);
