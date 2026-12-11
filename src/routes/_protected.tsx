import { useState } from 'react';
import { createFileRoute, redirect, Outlet, useMatchRoute } from '@tanstack/react-router';

import { Navbar } from '@/components/Navbar';
import { Sidebar } from '@/components/Sidebar';
import { TrendingTopics } from '@/components/TrendingTopics';

const ProtectedLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const matchRoute = useMatchRoute();


  let isProfilePage = false;
  if (matchRoute({ to: '/my-profile' }) || matchRoute({ to: '/users/$id' })) {
    isProfilePage = true;

  }

  let sidebar;
  if (isProfilePage) {
    sidebar = null;
  } else {
    sidebar = <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar onToggleSidebar={() => setIsSidebarOpen((currentState) => !currentState)} />
      <div className="flex flex-1 gap-6 p-6">
        {sidebar}
        <main className="flex-1 min-w-0">
          <Outlet />
        </main>
        <aside className="-my-6 -mr-6 hidden w-80 shrink-0 flex-col justify-center border-l lg:flex border-border bg-white p-6">
          <TrendingTopics />
        </aside>
      </div>
    </div>
  );
};

export const Route = createFileRoute('/_protected')({
  beforeLoad: ({ context }) => {
    if (!context.auth.isAuthenticated) {
      throw redirect({ to: '/login' });
    }
  },
  component: ProtectedLayout,
});
