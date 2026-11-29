import type { ReactNode } from 'react'

type AuthLayoutProps = {
  bannerSrc: string
  bannerAlt: string
  cardClassName?: string
  children: ReactNode
}

export function AuthLayout({ bannerSrc, bannerAlt, cardClassName = '', children }: AuthLayoutProps) {
  return (
    <main className="auth-background flex min-h-screen items-center justify-center overflow-hidden px-4 py-8 text-white sm:px-8">
      <div className={`auth-card relative z-10 grid w-full max-w-[994px] gap-8 rounded-[30px] bg-[#171c1d] p-6 shadow-2xl md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:gap-12 md:p-10 lg:gap-14 lg:p-[54px] ${cardClassName}`}>
        <div className="relative hidden min-h-[500px] overflow-hidden bg-black sm:block md:min-h-[590px]">
          <img
            className="absolute inset-0 h-full w-full object-cover"
            src={bannerSrc}
            alt={bannerAlt}
            width={407}
            height={683}
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />
          <div className="absolute inset-x-0 bottom-7 text-center text-2xl font-semibold leading-6 tracking-wide text-zinc-100 drop-shadow-lg">
            <span className="text-[#75f98a]">◉</span> code<br />connect
          </div>
        </div>
        <div className="flex flex-col items-center justify-center gap-4 py-3 md:py-0">
          <a href="/feed" className="w-full max-w-md text-right text-sm font-medium text-[#75f98a] hover:text-[#a5ffb1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#75f98a]">
            Explorar o feed sem entrar <span aria-hidden="true">→</span>
          </a>
          {children}
        </div>
      </div>
    </main>
  )
}
