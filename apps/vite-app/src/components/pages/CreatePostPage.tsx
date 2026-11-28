import { useEffect, useRef, useState } from 'react'
import { useSession } from '../../contexts/SessionContext'
import { apiRequest } from '../../lib/api'
import type { Post } from '../../types/feed'
import { FeedLayout } from '../templates/FeedLayout'
import { PostImageUploader } from '../molecules/PostImageUploader'

function readImageAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result)
      else reject(new Error('Não foi possível ler a imagem selecionada.'))
    }
    reader.onerror = () => reject(new Error('Não foi possível ler a imagem selecionada.'))
    reader.readAsDataURL(file)
  })
}

export function CreatePostPage() {
  const { user, isLoading } = useSession()
  const formRef = useRef<HTMLFormElement>(null)
  const [image, setImage] = useState<File | null>(null)
  const [tagInput, setTagInput] = useState('')
  const [tags, setTags] = useState<string[]>([])
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!isLoading && !user) window.location.replace('/login')
  }, [isLoading, user])

  function addTag(value = tagInput) {
    const tag = value.trim().replace(/,$/, '')
    if (tag && !tags.some((current) => current.toLocaleLowerCase() === tag.toLocaleLowerCase())) {
      if (tags.length >= 8) {
        setError('Adicione no máximo 8 tags por publicação.')
        setTagInput('')
        return
      }
      setTags((current) => [...current, tag])
    }
    setTagInput('')
  }

  function handleImageChange(file: File | null) {
    setError('')
    if (!file) {
      setImage(null)
      return
    }
    const acceptedTypes = ['image/png', 'image/jpeg', 'image/webp']
    if (!acceptedTypes.includes(file.type)) {
      setImage(null)
      setError('Selecione uma imagem PNG, JPG ou WebP.')
      return
    }
    if (file.size > 1024 * 1024) {
      setImage(null)
      setError('A imagem deve ter no máximo 1 MB.')
      return
    }
    setImage(file)
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!user) return
    const form = new FormData(event.currentTarget)
    setSaving(true)
    setError('')
    try {
      const thumbnailData = image ? await readImageAsDataUrl(image) : undefined
      const post = await apiRequest<Post>('/posts', {
        method: 'POST',
        body: JSON.stringify({
          title: form.get('title'),
          content: form.get('content'),
          tags: [...tags, ...(tagInput.trim() ? [tagInput.trim()] : [])],
          ...(thumbnailData ? { thumbnailData } : {}),
        }),
      })
      window.location.assign(`/posts/${post.id}`)
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Não foi possível publicar.')
    } finally {
      setSaving(false)
    }
  }

  function discard() {
    formRef.current?.reset()
    setImage(null)
    setTags([])
    setTagInput('')
    setError('')
  }

  return (
    <FeedLayout>
      <section className="mx-auto grid max-w-[996px] gap-6 rounded-xl bg-[#171c1d] p-5 sm:p-8 lg:grid-cols-2 lg:gap-6">
        <div>{user && <PostImageUploader file={image} onFileChange={handleImageChange} />}</div>

        <div>
          <a href="/feed" className="text-sm text-[#75f98a] hover:underline">
            ← Voltar ao feed
          </a>
          <h1 className="mt-4 text-2xl font-bold text-zinc-100">Novo projeto</h1>

          {isLoading && <p role="status" className="mt-6 text-zinc-400">Verificando sessão…</p>}
          {!isLoading && !user && (
            <p className="mt-6 text-zinc-300">
              Redirecionando para entrar.{' '}
              <a href="/login" className="text-[#75f98a] underline">Fazer login</a>
              {' ou '}
              <a href="/cadastro" className="text-[#75f98a] underline">criar cadastro</a>.
            </p>
          )}

          {user && (
            <form ref={formRef} className="mt-6 grid gap-5" onSubmit={(event) => void submit(event)}>
              <label className="grid gap-2 text-sm text-zinc-200" htmlFor="post-title">
                Nome do projeto
                <input
                  id="post-title"
                  className="rounded bg-zinc-400 px-4 py-3 text-base text-zinc-900 outline-none focus:ring-2 focus:ring-[#75f98a]"
                  name="title"
                  placeholder="Ex.: React zero to hero"
                  minLength={3}
                  maxLength={180}
                  required
                />
              </label>

              <label className="grid gap-2 text-sm text-zinc-200" htmlFor="post-content">
                Descrição
                <textarea
                  id="post-content"
                  className="min-h-36 resize-y rounded bg-zinc-400 px-4 py-3 text-base text-zinc-900 outline-none focus:ring-2 focus:ring-[#75f98a]"
                  name="content"
                  placeholder="Conte sobre seu projeto…"
                  maxLength={10000}
                  required
                />
              </label>

              <div className="grid gap-2 text-sm text-zinc-200">
                <label htmlFor="post-tag">Tags</label>
                <input
                  id="post-tag"
                  className="rounded bg-zinc-400 px-4 py-3 text-base text-zinc-900 outline-none focus:ring-2 focus:ring-[#75f98a]"
                  value={tagInput}
                  onChange={(event) => setTagInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ',') {
                      event.preventDefault()
                      addTag()
                    }
                  }}
                  placeholder="Digite uma tag e pressione Enter"
                />
                {tags.length > 0 && (
                  <ul className="flex flex-wrap gap-2" aria-label="Tags adicionadas">
                    {tags.map((tag) => (
                      <li key={tag} className="flex items-center gap-2 rounded bg-zinc-300 px-2 py-1 text-zinc-900">
                        {tag}
                        <button
                          type="button"
                          aria-label={`Remover tag ${tag}`}
                          onClick={() => setTags((current) => current.filter((item) => item !== tag))}
                          className="font-bold hover:text-rose-700"
                        >
                          ×
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}

              <div className="mt-2 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={discard}
                  disabled={saving}
                  className="min-w-40 rounded-lg border border-[#75f98a] px-5 py-3 font-semibold text-[#75f98a] hover:bg-[#75f98a]/10 disabled:opacity-50"
                >
                  Descartar <span aria-hidden="true">▣</span>
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="min-w-40 rounded-lg bg-[#75f98a] px-5 py-3 font-semibold text-[#0b2011] hover:bg-[#8cff9d] disabled:opacity-50"
                >
                  {saving ? 'Publicando…' : 'Publicar'} <span aria-hidden="true">↥</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </FeedLayout>
  )
}
