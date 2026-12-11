import { createFileRoute } from '@tanstack/react-router';
import { skipToken } from '@reduxjs/toolkit/query';

import { useGetMeQuery } from '@/services/authApi';
import { useGetUserPostsQuery } from '@/services/postsApi';
import { BackButton } from '@/components/BackButton';
import { Loader } from '@/components/Loader';
import { Posts } from '@/components/Posts';
import { ProfileCard } from '@/components/ProfileCard';
import { Button } from '@/components/ui/button';

const MyProfilePage = () => {
  const { data: user, isLoading: isUserLoading, error: userError } = useGetMeQuery();

  const postsQuery = useGetUserPostsQuery(user ? user.id : skipToken);

  const posts = postsQuery.data?.posts ?? [];

  let postsContent;
  if (postsQuery.isLoading) {
    postsContent = <Loader />;
  } else if (postsQuery.error) {
    postsContent = <p>Something went wrong loading your posts. Please try again.</p>;
  } else if (posts.length === 0) {
    postsContent = <p>You haven't posted anything yet.</p>;
  } else {
    postsContent = <Posts posts={posts} />;
  }

  let content;
  if (isUserLoading) {
    content = <Loader />;
  } else if (userError || !user) {
    content = <p>Something went wrong loading your profile. Please try again.</p>;
  } else {
    content = (
      <div className="flex flex-col gap-6 md:flex-row">
        <div className="w-full md:w-64 shrink-0">
          <ProfileCard
            user={user}
            tags={user.favoriteTags}
            actions={
              <>
                <Button size="xl" className="w-full h-11 bg-slate-100 text-primary hover:bg-slate-200">
                  Edit Personal Information
                </Button>
                <Button size="xl" className="w-full h-11">
                  See my likes
                </Button>
              </>
            }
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

export const Route = createFileRoute('/_protected/my-profile')({
  component: MyProfilePage,
});
