import type { ReactNode } from 'react';

import type { Tag } from '@/services/tagsApi';
import { ProfileSummary } from '@/components/ProfileSumary';
import type { ProfileSummaryUser } from '@/components/ProfileSumary';

interface ProfileCardProps {
  user: ProfileSummaryUser;
  actions?: ReactNode;
  tags?: Tag[];
}

const ProfileCard = ({ user, actions, tags }: ProfileCardProps) => {
  let actionsCard = null;
  if (actions) {
    actionsCard = (
      <div className="bg-white rounded-xl shadow-sm p-4 flex flex-col gap-3">
        {actions}
      </div>
    );
  }

  let preferences = null;
  if (tags) {
    preferences = (
      <div className="bg-white rounded-xl shadow-sm p-4">
        <p className="text-xs font-semibold tracking-widest text-muted-foreground">PREFERENCES</p>

        <div className="flex flex-wrap gap-2 mt-3">
          {tags.map((tag) => (
            <span key={tag.id} className="rounded-full bg-gray-100 px-3 py-1 text-xs">
              #{tag.slug}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <ProfileSummary user={user} />

      {actionsCard}

      {preferences}
    </div>
  );
};

export { ProfileCard };
