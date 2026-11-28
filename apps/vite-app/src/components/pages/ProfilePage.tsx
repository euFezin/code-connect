import { useEffect, useState } from 'react'
import { useSession } from '../../contexts/SessionContext'
import { apiRequest } from '../../lib/api'
import type { Post } from '../../types/feed'
import { PostCard } from '../molecules/PostCard'
import { FeedLayout } from '../templates/FeedLayout'

export function ProfilePage() {
  const { user, isLoading } = useSession()
  const [posts, setPosts] = useState<Post[]>([])
  const [loadingPosts, setLoadingPosts] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isLoading && !user) {
      window.location.replace('/login')
      return
    }
    if (!user) return

    const controller = new AbortController()
    apiRequest<Post[]>('/posts/mine', { signal: controller.signal })
      .then(setPosts)
      .catch((reason: Error) => {
        if (reason.name !== 'AbortError') setError(reason.message)
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingPosts(false)
      })
    return () => controller.abort()
  }, [isLoading, user])

  async function handleLike(post: Post) {
    const method = post.likedByMe ? 'DELETE' : 'POST'
    try {
      await apiRequest<void>(`/posts/${post.id}/likes`, { method })
      setPosts((current) => current.map((item) => item.id === post.id
        ? { ...item, likedByMe: !item.likedByMe, likesCount: item.likesCount + (item.likedByMe ? -1 : 1) }
        : item))
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Não foi possível atualizar a curtida.')
    }
  }

  return (
    <FeedLayout>
      <section className="mx-auto max-w-[996px]">
        <header className="mb-7 rounded-xl bg-[#171c1d] p-6 sm:p-8">
          <p className="text-sm text-zinc-400">Perfil</p>
          <h1 className="mt-2 text-3xl font-bold">{user?.name ?? 'Minha conta'}</h1>
          {user && <p className="mt-2 text-zinc-400">{user.email}</p>}
          <a href="/posts/new" className="mt-5 inline-flex rounded-lg border border-[#75f98a] px-4 py-2 text-[#75f98a] hover:bg-[#75f98a]/10">
            Nova publicação
          </a>
        </header>

        <h2 className="mb-4 text-xl font-semibold">Minhas publicações</h2>
        {isLoading || loadingPosts ? <p role="status" className="py-10 text-center text-zinc-400">Carregando perfil…</p> : null}
        {error && <p role="alert" className="py-8 text-center text-rose-300">{error}</p>}
        {!isLoading && !loadingPosts && !error && posts.length === 0 && (
          <div className="rounded-xl bg-[#171c1d] p-8 text-center text-zinc-400">
            <p>Você ainda não publicou nenhum projeto.</p>
            <a href="/posts/new" className="mt-3 inline-block text-[#75f98a] hover:underline">Criar primeira publicação</a>
          </div>
        )}
        {!loadingPosts && !error && posts.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} canInteract onLike={(item) => void handleLike(item)} />
            ))}
          </div>
        )}
      </section>
    </FeedLayout>
  )
}
