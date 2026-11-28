import { useState } from 'react'

type PostThumbnailProps = { src: string | null; alt: string; className?: string }

export function PostThumbnail({ src, alt, className = '' }: PostThumbnailProps) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return (
      <div
        aria-label={`${alt} (imagem indisponível)`}
        className={`flex items-center justify-center bg-gradient-to-br from-slate-700 via-slate-800 to-emerald-950 text-emerald-300 ${className}`}
        role="img"
      >
        <svg aria-hidden="true" className="h-12 w-12 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="8.5" cy="9" r="1.5" />
          <path d="m21 15-5-5L5 20" />
        </svg>
      </div>
    )
  }
  return <img className={className} src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
}
