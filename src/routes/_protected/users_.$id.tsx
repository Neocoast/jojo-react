import { createFileRoute, Navigate } from '@tanstack/react-router';

import { useGetMeQuery } from '@/services/authApi';
import { useGetUserQuery } from '@/services/users';
import { useGetUserPostsQuery } from '@/services/postsApi';
import { BackButton } from '@/components/BackButton';
import { FollowButton } from '@/components/FollowButton';
import { Loader } from '@/components/Loader';
import { Posts } from '@/components/Posts';
import { ProfileCard } from '@/components/ProfileCard';

const UserProfilePage = () => {
  const { id } = Route.useParams();
  const userId = Number(id);

  const { data: me } = useGetMeQuery();
  const { data: user, isLoading: isUserLoading, error: userError } = useGetUserQuery(userId);
  const postsQuery = useGetUserPostsQuery(userId);

  const posts = postsQuery.data?.posts ?? [];

  if (me && me.id === userId) {
    return <Navigate to="/my-profile" replace />;
  }

  let postsContent;
  if (postsQuery.isLoading) {
    postsContent = <Loader />;
  } else if (postsQuery.error) {
    postsContent = <p>Something went wrong loading the posts. Please try again.</p>;
  } else if (posts.length === 0) {
    postsContent = <p>This user hasn't posted anything yet.</p>;
  } else {
    postsContent = <Posts posts={posts} />;
  }

  let content;
  if (isUserLoading) {
    content = <Loader />;
  } else if (userError || !user) {
    content = <p>Something went wrong loading this profile. Please try again.</p>;
  } else {
    content = (
      <div className="flex flex-col gap-6 md:flex-row">
        <div className="w-full md:w-64 shrink-0">
          <ProfileCard
            user={user}
            actions={<FollowButton user={user} size="xl" className="w-full h-11" />}
          />
        </div>

        <div className="flex-1 min-w-0">
          {postsContent}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <BackButton />

      {content}
    </div>
  );
};

export const Route = createFileRoute('/_protected/users_/$id')({
  component: UserProfilePage,
});
