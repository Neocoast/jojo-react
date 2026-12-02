import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Home, UserPlus, Heart, LogOut } from 'lucide-react';
import { useSelector } from 'react-redux';

import type { RootState } from '@/services/store';

import { useGetMeQuery, useSignOutMutation } from '@/services/authApi';
import { Avatar } from '@/components/Avatar';
import { ConfirmationModal } from '@/components/ConfirmationModal';
import { NavButton } from '@/components/NavButton';
import { UserStat } from '@/components/UserStat';
import { cn } from '@/lib/utils';

const ROUTES = {
  login: '/login',
} as const;

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const navigate = useNavigate();
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
  const { data: user } = useGetMeQuery(undefined, { skip: !isAuthenticated });
  const [signOut, { isLoading: isSigningOut }] = useSignOutMutation();
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const handleLogout = async () => {
    await signOut();
    navigate({ to: ROUTES.login });
  };

  return (
      <div
        className={cn(
          'flex flex-col gap-4 w-64 shrink-0 fixed inset-y-0 left-0 z-30 pt-4 px-4 bg-transparent transition-transform',
          'md:relative md:translate-x-0 md:pt-0 md:px-0',
          isOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="bg-white rounded-xl overflow-hidden shadow-sm">
          <div className="relative overflow-hidden w-full h-39.5">
            {user && (
              <Avatar
                name={user.name}
                size="100%"
                className="absolute inset-0 h-full w-full"
                preserveAspectRatio="none"
              />
            )}

            <div className="absolute bottom-0 left-0 right-0 p-3 bg-linear-to-t from-black/50">
              <p className="font-semibold text-sm text-white">{user?.name}</p>
              <p className="text-white/80 text-xs">{user?.email}</p>
            </div>
          </div>
          <div className='flex m-4'>
            <UserStat label="FOLLOWING" count={user?.followees.length ?? 0} />
            <UserStat label="FOLLOWERS" count={user?.followers.length ?? 0} />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-2 flex flex-col">
          <NavButton icon={Home} label="Home" link="/" />
          <NavButton icon={UserPlus} label="Friends" link="/users" />
          <NavButton icon={Heart} label="Likes" />
          <NavButton icon={LogOut} label="Log Out" onClick={() => setIsLogoutModalOpen(true)} />
        </div>

        <ConfirmationModal
          open={isLogoutModalOpen}
          onOpenChange={setIsLogoutModalOpen}
          onConfirm={handleLogout}
          title="Log out of your account?"
          description="Your session will end on this device."
          confirmLabel="Log Out"
          isLoading={isSigningOut}
        />
      </div>
  );
};

export { Sidebar };
