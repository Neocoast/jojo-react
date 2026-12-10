import type { MeResponse } from '@/services/auth.interfaces';
import { Button } from '@/components/ui/button';
import { ProfileSummary } from '@/components/ProfileSumary';

interface ProfileCardProps {
  user: MeResponse;
}

const ProfileCard = ({ user }: ProfileCardProps) => (
  <div className="flex flex-col gap-4">
    <ProfileSummary user={user} />

    <div className="bg-white rounded-xl shadow-sm p-4 flex flex-col gap-3">
      <Button size="xl" className="w-full h-11 bg-slate-100 text-primary hover:bg-slate-200">
        Edit Personal Information
      </Button>
      <Button size="xl" className="w-full h-11">
        See my likes
      </Button>
    </div>

    <div className="bg-white rounded-xl shadow-sm p-4">
      <p className="text-xs font-semibold tracking-widest text-muted-foreground">PREFERENCES</p>

      <div className="flex flex-wrap gap-2 mt-3">
        {user.favoriteTags.map((tag) => (
          <span key={tag.id} className="rounded-full bg-gray-100 px-3 py-1 text-xs">
            #{tag.slug}
          </span>
        ))}
      </div>
    </div>
  </div>
);

export { ProfileCard };
