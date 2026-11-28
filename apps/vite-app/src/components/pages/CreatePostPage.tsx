import { useState } from 'react'
import { useSession } from '../../contexts/SessionContext'
import { apiRequest } from '../../lib/api'
import type { Post } from '../../types/feed'
import { FeedLayout } from '../templates/FeedLayout'

export function CreatePostPage() {
  const { user, isLoading } = useSession()
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setSaving(true)
    setError('')
    try {
      const post = await apiRequest<Post>('/posts', {
        method: 'POST',
        body: JSON.stringify({
          title: form.get('title'),
          content: form.get('content'),
          thumbnailUrl: form.get('thumbnailUrl') || null,
          tags: String(form.get('tags') || '').split(',').map((tag) => tag.trim()).filter(Boolean),
        }),
      })
      window.location.assign(`/posts/${post.id}`)
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Não foi possível publicar')
    } finally {
      setSaving(false)
    }
  }

  return <FeedLayout><section className="mx-auto max-w-2xl rounded-xl bg-[#171c1d] p-6 sm:p-8">
    <a href="/feed" className="text-sm text-[#75f98a]">← Voltar ao feed</a>
    <h1 className="mt-5 text-3xl font-bold">Criar publicação</h1>
    {isLoading && <p role="status" className="mt-4 text-zinc-400">Verificando sessão…</p>}
    {!isLoading && !user && <p className="mt-4 text-zinc-300">É necessário entrar para publicar. <a href="/login" className="text-[#75f98a] underline">Fazer login</a></p>}
    {user && <form className="mt-6 grid gap-5" onSubmit={(event) => void submit(event)}>
      <label className="grid gap-2 text-sm">Título<input className="rounded bg-zinc-800 p-3 text-base outline-none focus:ring-2 focus:ring-emerald-400" name="title" minLength={3} maxLength={180} required /></label>
      <label className="grid gap-2 text-sm">Conteúdo<textarea className="min-h-44 rounded bg-zinc-800 p-3 text-base outline-none focus:ring-2 focus:ring-emerald-400" name="content" maxLength={10000} required /></label>
      <label className="grid gap-2 text-sm">URL da thumbnail (opcional)<input className="rounded bg-zinc-800 p-3 text-base outline-none focus:ring-2 focus:ring-emerald-400" name="thumbnailUrl" type="url" /></label>
      <label className="grid gap-2 text-sm">Tags separadas por vírgula<input className="rounded bg-zinc-800 p-3 text-base outline-none focus:ring-2 focus:ring-emerald-400" name="tags" placeholder="React, Acessibilidade" /></label>
      {error && <p role="alert" className="text-rose-300">{error}</p>}
      <button disabled={saving} className="rounded-lg bg-[#75f98a] px-5 py-3 font-semibold text-[#0b2011] disabled:opacity-50">{saving ? 'Publicando…' : 'Publicar'}</button>
    </form>}
  </section></FeedLayout>
}
