import { createFileRoute } from '@tanstack/react-router'
import { useSelector } from 'react-redux'

import type { RootState } from '@/services/store'
import { CreatePostForm } from '@/components/CreatePostForm'
import { Posts } from '@/components/Posts'
import { Loader } from '@/components/Loader'
import { useGetFeedQuery, useGetPostsQuery } from '@/services/postsApi'

const RouteComponent = () => {
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated)
  const feedQuery = useGetFeedQuery(undefined, { skip: !isAuthenticated })
  const postsQuery = useGetPostsQuery(undefined, { skip: isAuthenticated })

  const { data, isLoading, error } = isAuthenticated ? feedQuery : postsQuery

  const posts = data?.posts ?? []

  let content;
  if (isLoading) {
    content = <Loader />
  } else if (error) {
    content = <p>Something went wrong. Please try again.</p>
  } else if (posts.length === 0) {
    content = <p>No posts yet.</p>
  } else {
    content = <Posts posts={posts} />
  }

  return (
    <div className="max-w-2xl flex flex-col gap-4">
      <CreatePostForm />
      {content}
    </div>
  )
}

export const Route = createFileRoute('/_protected/')({
  component: RouteComponent,
})
