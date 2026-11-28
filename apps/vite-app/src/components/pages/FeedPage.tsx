import { useEffect, useMemo, useState } from 'react'
import { useSession } from '../../contexts/SessionContext'
import { apiRequest } from '../../lib/api'
import type { Post } from '../../types/feed'
import { FeedLayout } from '../templates/FeedLayout'
import { FeedSearch } from '../molecules/FeedSearch'
import { PostCard } from '../molecules/PostCard'

export function FeedPage() {
  const { user } = useSession()
  const [posts, setPosts] = useState<Post[]>([])
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<'recent' | 'oldest'>('recent')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const timer = window.setTimeout(() => setSearch(searchInput.trim()), 300)
    return () => window.clearTimeout(timer)
  }, [searchInput])

  useEffect(() => {
    const abortController = new AbortController()
    const params = new URLSearchParams({ sort })
    if (search) params.set('search', search)
    setLoading(true)
    setError('')
    apiRequest<Post[]>(`/posts?${params}`, { signal: abortController.signal })
      .then(setPosts)
      .catch((reason: Error) => {
        if (reason.name !== 'AbortError') setError(reason.message)
      })
      .finally(() => {
        if (!abortController.signal.aborted) setLoading(false)
      })
    return () => abortController.abort()
  }, [search, sort, user?.id])

  const tags = useMemo(() => [...new Set(posts.flatMap((post) => post.tags))].slice(0, 6), [posts])

  async function handleLike(post: Post) {
    if (!user) return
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
      <div className="mx-auto max-w-[996px]">
        <FeedSearch value={searchInput} onChange={setSearchInput} />
        <div className="mt-3 flex min-h-9 flex-wrap items-center gap-2">
          {tags.map((tag) => (
            <button key={tag} onClick={() => setSearchInput(tag)} className="rounded bg-zinc-300 px-2 py-1 text-sm text-zinc-900 hover:bg-white">{tag}</button>
          ))}
          {(searchInput || search) && <button className="ml-auto text-sm text-zinc-400 hover:text-white" onClick={() => setSearchInput('')}>Limpar tudo</button>}
        </div>

        <div className="mt-9 mb-5 flex justify-center gap-8">
          <button aria-pressed={sort === 'recent'} onClick={() => setSort('recent')} className={sort === 'recent' ? 'font-semibold text-[#75f98a] underline underline-offset-4' : 'text-zinc-400'}>Recentes</button>
          <button aria-pressed={sort === 'oldest'} onClick={() => setSort('oldest')} className={sort === 'oldest' ? 'font-semibold text-[#75f98a] underline underline-offset-4' : 'text-zinc-400'}>Antigos</button>
        </div>

        {loading && <p role="status" className="py-12 text-center text-zinc-400">Carregando publicações…</p>}
        {error && <p role="alert" className="py-12 text-center text-rose-300">{error}</p>}
        {!loading && !error && posts.length === 0 && <p className="py-12 text-center text-zinc-400">Nenhum post encontrado.</p>}
        {!loading && !error && <div className="grid gap-5 md:grid-cols-2">
          {posts.map((post) => <PostCard key={post.id} post={post} canInteract={Boolean(user)} onLike={(item) => void handleLike(item)} />)}
        </div>}
      </div>
    </FeedLayout>
  )
}
