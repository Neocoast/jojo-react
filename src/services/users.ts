import { api } from './api';

export interface User {
  id: number;
  name: string;
  email: string;
  followed?: boolean;
}

export interface GetUsersResponse {
  users: User[];
}

export interface GetUsersParams {
  search?: string;
}

export interface UserProfile {
  id: number;
  name: string;
  email: string;
  followed: boolean;
  followers: User[];
  followees: User[];
}

export const usersApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getUsers: builder.query<GetUsersResponse, GetUsersParams>({
      query: (params) => ({
        url: '/users',
        params,
      }),
      providesTags: ['User'],
    }),
    getUser: builder.query<UserProfile, number>({
      query: (id) => `/users/${id}`,
      providesTags: ['User'],
    }),
    followUser: builder.mutation<void, number>({
      query: (id) => ({
        url: `/users/${id}/follow`,
        method: 'POST',
      }),
      invalidatesTags: ['User'],
      async onQueryStarted(id, { dispatch, getState, queryFulfilled }) {
        // 1. Todas las listas de usuarios que están en cache
        const entries = usersApi.util.selectInvalidatedBy(getState(), ['User']);
        const patches = [];

        // 2. En cada lista, marco al usuario como seguido sin esperar al servidor
        for (const entry of entries) {
          if (entry.endpointName === 'getUsers') {
            const patch = dispatch(
              usersApi.util.updateQueryData('getUsers', entry.originalArgs, (draft) => {
                const user = draft.users.find((u) => u.id === id);
                if (user) {
                  user.followed = true;
                }
              }),
            );
            patches.push(patch);
          } else if (entry.endpointName === 'getUser' && entry.originalArgs === id) {
            const patch = dispatch(
              usersApi.util.updateQueryData('getUser', id, (draft) => {
                draft.followed = true;
              }),
            );
            patches.push(patch);
          }
        }

        // 3. Si el servidor falla, deshago los cambios
        try {
          await queryFulfilled;
        } catch {
          patches.forEach((patch) => patch.undo());
        }
      },
    }),
    unfollowUser: builder.mutation<void, number>({
      query: (id) => ({
        url: `/users/${id}/follow`,
        method: 'DELETE',
      }),
      invalidatesTags: ['User'],
      async onQueryStarted(id, { dispatch, getState, queryFulfilled }) {
        // 1. Todas las listas de usuarios que están en cache
        const entries = usersApi.util.selectInvalidatedBy(getState(), ['User']);
        const patches = [];

        // 2. En cada lista, marco al usuario como no seguido sin esperar al servidor
        for (const entry of entries) {
          if (entry.endpointName === 'getUsers') {
            const patch = dispatch(
              usersApi.util.updateQueryData('getUsers', entry.originalArgs, (draft) => {
                const user = draft.users.find((u) => u.id === id);
                if (user) {
                  user.followed = false;
                }
              }),
            );
            patches.push(patch);
          } else if (entry.endpointName === 'getUser' && entry.originalArgs === id) {
            const patch = dispatch(
              usersApi.util.updateQueryData('getUser', id, (draft) => {
                draft.followed = false;
              }),
            );
            patches.push(patch);
          }
        }

        // 3. Si el servidor falla, deshago los cambios
        try {
          await queryFulfilled;
        } catch {
          patches.forEach((patch) => patch.undo());
        }
      },
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetUserQuery,
  useFollowUserMutation,
  useUnfollowUserMutation,
} = usersApi;
