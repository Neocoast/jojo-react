import { Link } from '@tanstack/react-router';
import { MoreVertical, Heart, MessageCircle, Repeat2, Share2, Send } from 'lucide-react';

import type { PostData } from '@/services/posts.interfaces';
import { Avatar } from '@/components/Avatar';
import { formatPublished } from '@/lib/date';

interface PostProps {
  post: PostData;
}

const Post = ({ post }: PostProps) => (
  <div className="bg-white rounded-xl shadow-sm p-4 flex flex-col gap-4">
    <div className="flex items-center gap-4">
      <Link
        to="/users/$id"
        params={{ id: String(post.author.id) }}
        className="flex flex-1 min-w-0 items-center gap-4 rounded-lg hover:opacity-80"
      >
        <Avatar name={post.author.name} size={40} className="rounded-full" />
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm">{post.author.name}</p>
          <p className="text-xs text-muted-foreground">{post.author.email}</p>
        </div>
      </Link>
      <button aria-label="Post options">
        <MoreVertical className="size-4 text-muted-foreground" />
      </button>
    </div>

    <div className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-4">
        <h3 className="min-w-0 wrap-break-word text-base font-medium leading-7 text-foreground">{post.title}</h3>
        <span className="shrink-0 text-xs text-muted-foreground">{formatPublished(post.publishedAt)}</span>
      </div>

      <div className="flex gap-2">
        {post.tags.map((tag) => (
          <span key={tag.id} className="text-xs font-normal leading-4 text-foreground bg-muted rounded-full px-3 py-1">
            {tag.slug}
          </span>
        ))}
      </div>

      <p className="whitespace-pre-line wrap-break-word text-base font-normal leading-6 text-muted-foreground">{post.body}</p>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-normal leading-none text-primary">
        <span className="flex items-center gap-1.5">
          <Heart className="size-4" /> {post.likesCount} Likes
        </span>
        <span className="flex items-center gap-1.5">
          <MessageCircle className="size-4" /> 0 Comments
        </span>
        <span className="flex items-center gap-1.5">
          <Repeat2 className="size-4" /> 0 Re-posts
        </span>
        <span className="flex items-center gap-1.5">
          <Share2 className="size-4" /> 0 Share
        </span>
      </div>
    </div>

    <div className="flex items-center gap-3 border-t border-border pt-3">
      <Avatar name={post.author.name} size={32} className="rounded-full" />
      <input
        type="text"
        placeholder="Write your comment..."
        className="flex-1 text-sm outline-none"
      />
      <Send className="size-4 text-muted-foreground" />
    </div>
  </div>
);

export { Post };
