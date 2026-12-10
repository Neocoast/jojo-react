import { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { Home, UserPlus, Heart, LogOut } from 'lucide-react';
import { useSelector } from 'react-redux';

import type { RootState } from '@/services/store';

import { useGetMeQuery, useSignOutMutation } from '@/services/authApi';
import { ConfirmationModal } from '@/components/ConfirmationModal';
import { NavButton } from '@/components/NavButton';
import { cn } from '@/lib/utils';
import { ProfileSummary } from './ProfileSumary';

const ROUTES = {
  login: '/login',
  myProfile: '/my-profile',
} as const;

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar = ({ isOpen }: SidebarProps) => {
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
        {user && (
          <Link to={ROUTES.myProfile} className="block rounded-xl transition-opacity hover:opacity-90">
            <ProfileSummary user={user} />
          </Link>
        )}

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
