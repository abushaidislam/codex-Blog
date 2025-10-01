import Link from 'next/link';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

interface UserBadgeProps {
  user: {
    id: string;
    name: string;
    username: string;
    avatarUrl: string | null;
  };
}

export function UserBadge({ user }: UserBadgeProps) {
  return (
    <div className="flex items-center gap-3">
      <Link href={`/@${user.username}`}>
        <Avatar className="h-10 w-10">
          <AvatarImage src={user.avatarUrl || undefined} />
          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
        </Avatar>
      </Link>

      <div className="flex-1 min-w-0">
        <Link
          href={`/@${user.username}`}
          className="font-semibold text-sm hover:underline truncate block"
        >
          {user.name}
        </Link>
        <p className="text-xs text-muted-foreground truncate">@{user.username}</p>
      </div>

      <Button variant="outline" size="sm">
        Follow
      </Button>
    </div>
  );
}
