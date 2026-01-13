import { createCrudApi, createCrudHooks } from '../crud/crud.factory';

export interface PostCategory {
  id: number;
  name: string;
  slug: string;
}

export interface CreatePostCategoryDto {
  name: string;
  slug: string;
}

export interface UpdatePostCategoryDto {
  name?: string;
}

export const postCategoriesApi = createCrudApi<
  CreatePostCategoryDto,
  UpdatePostCategoryDto,
  PostCategory
>('/post-categories');

export const postCategoryHooks = createCrudHooks('post-categories', postCategoriesApi);
