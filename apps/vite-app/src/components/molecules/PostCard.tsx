import { PostThumbnail } from '../atoms/PostThumbnail'
import type { Post } from '../../types/feed'

type PostCardProps = { post: Post; canInteract: boolean; onLike: (post: Post) => void }

export function PostCard({ post, canInteract, onLike }: PostCardProps) {
  const detailHref = `/posts/${post.id}`
  const excerpt = post.content.length > 150 ? `${post.content.slice(0, 147)}…` : post.content
  return (
    <article className="flex min-h-[390px] flex-col overflow-hidden rounded-lg bg-[#171c1d] shadow-lg">
      <a href={detailHref} aria-label={`Abrir post: ${post.title}`} className="block h-48 bg-zinc-600">
        <PostThumbnail src={post.thumbnailUrl} alt={`Thumbnail do post ${post.title}`} className="h-full w-full object-cover" />
      </a>
      <div className="flex flex-1 flex-col p-4">
        <a className="line-clamp-2 font-semibold leading-6 hover:text-[#75f98a]" href={detailHref}>{post.title}</a>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-zinc-300">{excerpt}</p>
        <div className="mt-auto flex items-end justify-between gap-2 pt-6 text-xs text-zinc-400">
          <div className="flex gap-3">
            <button
              aria-label={`${post.likedByMe ? 'Descurtir' : 'Curtir'} post (${post.likesCount})`}
              aria-pressed={post.likedByMe}
              className="text-left hover:text-[#75f98a] disabled:cursor-not-allowed disabled:opacity-60"
              disabled={!canInteract}
              onClick={() => onLike(post)}
              title={canInteract ? undefined : 'Entre para curtir'}
            >
              <span className={post.likedByMe ? 'text-[#75f98a]' : ''}>♡</span><br />{post.likesCount}
            </button>
            <a aria-label={`Ver comentários (${post.commentsCount})`} className="hover:text-[#75f98a]" href={`${detailHref}#comments`}>▤<br />{post.commentsCount}</a>
          </div>
          <a href={detailHref} className="max-w-32 truncate text-right font-semibold hover:text-[#75f98a]">@{post.authorName}</a>
        </div>
      </div>
    </article>
  )
}
