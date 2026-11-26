type SocialLoginLinkProps = {
  provider: 'Github' | 'Google'
  image: string
  label: string
}

export function SocialLoginLink({ provider, image, label }: SocialLoginLinkProps) {
  return (
    <a
      aria-label={`Entrar com ${label}`}
      className="group flex min-w-14 flex-col items-center gap-1 rounded px-2 py-1 text-xs text-zinc-300 transition hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-emerald-300"
      href={`/auth/${provider.toLowerCase()}`}
    >
      <img className="h-8 w-8 object-contain" src={image} alt="" />
      <span>{label}</span>
    </a>
  )
}
