import { Avatar } from '@/components/Avatar';
import { UserStat } from "./UserStat";


export interface ProfileSummaryUser {
  name: string;
  email: string;
  followers: { id: number }[];
  followees: { id: number }[];
}

interface ProfileSummaryProps {
  user: ProfileSummaryUser;
}


const ProfileSummary =({ user }: ProfileSummaryProps) => (
  <div className="bg-white rounded-xl overflow-hidden shadow-sm">
    <div className="relative overflow-hidden w-full h-39.5">

      <Avatar
        name={user.name}
        size="100%"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      />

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
);

export { ProfileSummary }
