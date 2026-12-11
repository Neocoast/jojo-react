import { api } from './api'
import type { CreatePostPayload, PostsResponse } from './posts.interfaces'

export const postsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getPosts: builder.query<PostsResponse, void>({
      providesTags: ['Post'],
      query: () => ({ url: '/posts' }),
    }),
    getFeed: builder.query<PostsResponse, void>({
      providesTags: ['Post'],
      query: () => ({ url: '/feed' }),
    }),
    getUserPosts: builder.query<PostsResponse, number>({
      providesTags: ['Post'],
      query: (userId) => ({ url: '/posts', params: { user_id: userId } }),
    }),
    createPost: builder.mutation<void, CreatePostPayload>({
      // Creating a post refetches the lists tagged with 'Post'
      invalidatesTags: ['Post'],
      query: (payload) => {
        const requestBody = { post: payload }

        return {
          url: '/posts',
          method: 'POST',
          body: requestBody,
        }
      },
    }),
  }),
})

export const { useGetPostsQuery, useGetFeedQuery, useGetUserPostsQuery, useCreatePostMutation } = postsApi
