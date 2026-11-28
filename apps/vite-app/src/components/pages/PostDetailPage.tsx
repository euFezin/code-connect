import { useEffect, useState } from 'react'
import { useSession } from '../../contexts/SessionContext'
import { apiRequest } from '../../lib/api'
import type { Post } from '../../types/feed'
import { PostThumbnail } from '../atoms/PostThumbnail'
import { FeedLayout } from '../templates/FeedLayout'

type PostDetailPageProps = { postId: string }

export function PostDetailPage({ postId }: PostDetailPageProps) {
  const { user } = useSession()
  const [post, setPost] = useState<Post | null>(null)
  const [comment, setComment] = useState('')
  const [error, setError] = useState('')

  async function loadPost() {
    try {
      setPost(await apiRequest<Post>(`/posts/${postId}`))
      setError('')
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Não foi possível carregar o post')
    }
  }

  useEffect(() => { void loadPost() }, [postId])

  async function submitComment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!user || !comment.trim()) return
    try {
      await apiRequest(`/posts/${postId}/comments`, {
        method: 'POST',
        body: JSON.stringify({ content: comment.trim() }),
      })
      setComment('')
      await loadPost()
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Não foi possível enviar o comentário.')
    }
  }

  async function toggleLike() {
    if (!user || !post) return
    try {
      await apiRequest(`/posts/${post.id}/likes`, { method: post.likedByMe ? 'DELETE' : 'POST' })
      await loadPost()
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Não foi possível atualizar a curtida.')
    }
  }

  return (
    <FeedLayout>
      <article className="mx-auto max-w-[900px] rounded-xl bg-[#171c1d] p-5 sm:p-8">
        <a href="/feed" className="text-sm text-[#75f98a] hover:underline">← Voltar ao feed</a>
        {error && <p role="alert" className="mt-6 text-rose-300">{error}</p>}
        {!post && !error && <p role="status" className="mt-6 text-zinc-400">Carregando post…</p>}
        {post && <>
          <p className="mt-6 text-sm text-zinc-400">{post.authorName} · {new Date(post.createdAt).toLocaleDateString('pt-BR')}</p>
          <h1 className="mt-2 text-3xl font-bold">{post.title}</h1>
          <div className="mt-6 h-72 overflow-hidden rounded-lg bg-zinc-700 sm:h-[420px]">
            <PostThumbnail src={post.thumbnailUrl} alt={`Thumbnail do post ${post.title}`} className="h-full w-full object-cover" />
          </div>
          <p className="mt-6 whitespace-pre-wrap leading-7 text-zinc-200">{post.content}</p>
          <div className="mt-5 flex flex-wrap gap-2">{post.tags.map((tag) => <span className="rounded bg-zinc-700 px-2 py-1 text-sm" key={tag}>{tag}</span>)}</div>
          <button className="mt-6 rounded border border-zinc-600 px-4 py-2 text-sm text-zinc-200 hover:border-[#75f98a] disabled:opacity-50" disabled={!user} title={!user ? 'Entre para curtir' : undefined} onClick={() => void toggleLike()}>
            {post.likedByMe ? '♥ Descurtir' : '♡ Curtir'} · {post.likesCount}
          </button>

          <section className="mt-10 border-t border-white/10 pt-7" id="comments">
            <h2 className="text-xl font-semibold">Comentários ({post.commentsCount})</h2>
            {user ? <form className="mt-4 grid gap-3" onSubmit={(event) => void submitComment(event)}>
              <label className="sr-only" htmlFor="comment">Escreva um comentário</label>
              <textarea id="comment" className="min-h-24 rounded-lg border border-zinc-700 bg-[#0b1113] p-3 text-zinc-100 outline-none focus:border-emerald-400" maxLength={2000} value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Escreva um comentário…" required />
              <button className="justify-self-end rounded-lg bg-[#75f98a] px-5 py-2 font-semibold text-[#0b2011] disabled:opacity-50" disabled={!comment.trim()}>Comentar</button>
            </form> : <p className="mt-4 text-sm text-zinc-400">Entre para participar da conversa. <a href="/login" className="text-[#75f98a] underline">Fazer login</a></p>}
            <ul className="mt-6 grid gap-4">{post.comments?.map((item) => <li className="rounded-lg bg-[#0b1113] p-4" key={item.id}><p className="font-medium">{item.authorName}</p><p className="mt-2 whitespace-pre-wrap text-zinc-300">{item.content}</p></li>)}</ul>
          </section>
        </>}
      </article>
    </FeedLayout>
  )
}
