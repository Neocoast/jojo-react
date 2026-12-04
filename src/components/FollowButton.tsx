import { useEffect, useState } from 'react';
import { UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';

import { useFollowUserMutation, useUnfollowUserMutation } from '@/services/users';
import { Button } from '@/components/ui/button';

interface FollowButtonProps {
  user: {
    id: number;
    name: string;
    followed?: boolean;
  };
  size?: 'default' | 'xl';
  className?: string;
}

const FollowButton = ({ user, size, className }: FollowButtonProps) => {
  const [followUser, { isLoading: isFollowing }] = useFollowUserMutation();
  const [unfollowUser, { isLoading: isUnfollowing }] = useUnfollowUserMutation();

  // Lo último que el usuario apretó y el servidor todavía no confirmó.
  // null = no hay nada pendiente, se usa lo que dice el servidor.
  const [pendingFollowed, setPendingFollowed] = useState<boolean | null>(null);

  let isFollowed;
  if (pendingFollowed !== null) {
    isFollowed = pendingFollowed;
  } else {
    isFollowed = user.followed;
  }

  // Cuando la lista que viene del servidor ya coincide con lo que se apretó,
  // dejamos de recordarlo y volvemos a usar el dato real.
  useEffect(() => {
    if (pendingFollowed === user.followed) {
      setPendingFollowed(null);
    }
  }, [user.followed, pendingFollowed]);

  const handleFollow = async () => {
    setPendingFollowed(true);

    const { error } = await followUser(user.id);

    if (error) {
      setPendingFollowed(null);
      toast.error('Something went wrong. Please try again.');
      return;
    }

    toast.success(`You are now following ${user.name}`);
  };

  const handleUnfollow = async () => {
    setPendingFollowed(false);

    const { error } = await unfollowUser(user.id);

    if (error) {
      setPendingFollowed(null);
      toast.error('Something went wrong. Please try again.');
      return;
    }

    toast.success(`You unfollowed ${user.name}`);
  };

  if (isFollowed) {
    return (
      <Button
        variant="secondary"
        size={size}
        className={className}
        onClick={handleUnfollow}
        disabled={isUnfollowing}
      >
        Following
      </Button>
    );
  }

  return (
    <Button
      size={size}
      className={className}
      onClick={handleFollow}
      disabled={isFollowing}
    >
      <UserPlus />
      Follow
    </Button>
  );
};

export { FollowButton };
