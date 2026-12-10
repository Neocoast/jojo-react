import { createFileRoute, useCanGoBack, useNavigate, useRouter } from '@tanstack/react-router';
import { skipToken } from '@reduxjs/toolkit/query';
import { ChevronLeft } from 'lucide-react';

import { useGetMeQuery } from '@/services/authApi';
import { useGetUserPostsQuery } from '@/services/postsApi';
import { Loader } from '@/components/Loader';
import { Posts } from '@/components/Posts';
import { ProfileCard } from '@/components/ProfileCard';
import { Button } from '@/components/ui/button';

const MyProfilePage = () => {
  const router = useRouter();
  const navigate = useNavigate();
  const canGoBack = useCanGoBack();

  // Si ya se pidió /users/me (por ejemplo desde el Sidebar), RTK Query usa el cache
  const { data: user, isLoading: isUserLoading, error: userError } = useGetMeQuery();

  // No pedimos los posts hasta tener el id del usuario
  const postsQuery = useGetUserPostsQuery(user ? user.id : skipToken);

  const posts = postsQuery.data?.posts ?? [];

  // Si entraron directo por URL no hay página anterior en la app, entonces vamos a la Home
  const handleBack = () => {
    if (canGoBack) {
      router.history.back();
    } else {
      navigate({ to: '/' });
    }
  };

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
          <ProfileCard user={user} />
        </div>

        <div className="flex-1 min-w-0">
          {postsContent}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <Button variant="ghost" onClick={handleBack}>
          <ChevronLeft />
          Back
        </Button>
      </div>

      {content}
    </div>
  );
};

export const Route = createFileRoute('/_protected/my-profile')({
  component: MyProfilePage,
});
