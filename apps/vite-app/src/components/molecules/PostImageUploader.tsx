import { useEffect, useState } from 'react'
import { PostThumbnail } from '../atoms/PostThumbnail'

type PostImageUploaderProps = {
  file: File | null
  onFileChange: (file: File | null) => void
}

export function PostImageUploader({ file, onFileChange }: PostImageUploaderProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null)
      return
    }

    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  return (
    <div className="grid content-start gap-3">
      <div className="aspect-[4/3] overflow-hidden rounded-lg bg-zinc-500 p-3 sm:p-5">
        <PostThumbnail
          src={previewUrl}
          alt={file ? `Prévia de ${file.name}` : 'Prévia da imagem da publicação'}
          className="h-full w-full rounded-lg object-cover"
        />
      </div>
      <label
        htmlFor="post-image-upload"
        className="flex min-h-14 cursor-pointer items-center justify-center gap-2 rounded-lg border border-zinc-500 px-4 text-center font-semibold text-zinc-300 transition hover:border-[#75f98a] hover:text-[#75f98a] focus-within:ring-2 focus-within:ring-[#75f98a]"
      >
        Carregar imagem <span aria-hidden="true">↥</span>
        <input
          id="post-image-upload"
          className="sr-only"
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={(event) => {
            onFileChange(event.currentTarget.files?.[0] ?? null)
            event.currentTarget.value = ''
          }}
        />
      </label>
      {file && (
        <div className="flex min-w-0 items-center gap-2 text-sm text-zinc-400">
          <span className="min-w-0 flex-1 truncate" title={file.name}>
            {file.name}
          </span>
          <button
            type="button"
            aria-label={`Excluir imagem ${file.name}`}
            onClick={() => onFileChange(null)}
            className="shrink-0 rounded px-2 py-1 text-zinc-400 hover:text-[#75f98a] focus-visible:outline-2 focus-visible:outline-[#75f98a]"
          >
            Excluir
          </button>
        </div>
      )}
      <p className="text-xs text-zinc-500">PNG, JPG ou WebP · até 1 MB</p>
    </div>
  )
}
