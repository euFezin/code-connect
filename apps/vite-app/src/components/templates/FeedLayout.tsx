import type { ReactNode } from 'react'
import { useSession } from '../../contexts/SessionContext'

type FeedLayoutProps = { children: ReactNode }

export function FeedLayout({ children }: FeedLayoutProps) {
  const { user, logout } = useSession()
  const currentPath = window.location.pathname
  const profileIcon = <img src="/account_circle%20(1).png" alt="" aria-hidden="true" className="mx-auto mb-1 h-7 w-7 object-contain" />
  const loginIcon = <img src="/login.png" alt="" aria-hidden="true" className="h-6 w-6 object-contain" />
  const logoutIcon = <img src="/logout%20(2).png" alt="" aria-hidden="true" className="h-6 w-6 object-contain" />
  return (
    <div className="min-h-screen bg-[#030d10] text-zinc-100">
      <div className="mx-auto flex min-h-screen max-w-[1280px] gap-6 px-4 py-5 lg:px-8">
        <aside className="sticky top-5 hidden h-fit w-44 shrink-0 flex-col rounded-xl bg-[#171c1d] px-3 py-5 sm:flex">
          <a href="/feed" className="mb-12 text-center text-xl font-bold leading-5"><span className="text-[#75f98a]">◉</span> code<br />connect</a>
          {user && <a href="/posts/new" className="mb-7 rounded-lg border border-[#75f98a] px-3 py-3 text-center text-[#75f98a] hover:bg-[#75f98a]/10">Publicar</a>}
          <a href="/feed" className="rounded-lg px-3 py-3 text-center hover:bg-white/5"><span aria-hidden="true">▤</span><br />Feed</a>
          {user ? (
            <a href="/perfil" className="rounded-lg px-3 py-3 text-center hover:bg-white/5">{profileIcon}Perfil</a>
          ) : (
            <span aria-disabled="true" className="cursor-not-allowed rounded-lg px-3 py-3 text-center text-zinc-600">{profileIcon}Perfil</span>
          )}
          <a href="/sobre-nos" aria-current={currentPath === '/sobre-nos' ? 'page' : undefined} className={`rounded-lg px-3 py-3 text-center hover:bg-white/5 ${currentPath === '/sobre-nos' ? 'text-white' : 'text-zinc-400'}`}>ⓘ<br />Sobre nós</a>
          {user ? <button className="mt-2 flex w-full flex-col items-center rounded-lg px-3 py-3 text-center text-zinc-300 hover:bg-white/5" onClick={logout}><span className="mb-1">{logoutIcon}</span>Sair</button> : <a className="mt-2 flex flex-col items-center rounded-lg px-3 py-3 text-center text-zinc-300 hover:bg-white/5" href="/login"><span className="mb-1">{loginIcon}</span>Login</a>}
        </aside>
        <main className="min-w-0 flex-1">
          <div className="sticky top-0 z-20 -mx-4 mb-4 bg-[#030d10]/95 px-4 py-3 backdrop-blur sm:hidden">
            <div className="mb-3 flex items-center">
              <a href="/feed" className="font-bold"><span className="text-[#75f98a]">◉</span> code connect</a>
            </div>
            <nav aria-label="Navegação principal" className="flex gap-2 overflow-x-auto">
            <a href="/feed" className="shrink-0 rounded-lg bg-[#171c1d] px-3 py-2 text-sm text-zinc-300">Feed</a>
            {user && <a href="/perfil" className="flex shrink-0 items-center gap-2 rounded-lg bg-[#171c1d] px-3 py-2 text-sm text-zinc-300"><img src="/account_circle%20(1).png" alt="" aria-hidden="true" className="h-5 w-5 object-contain" />Perfil</a>}
            {user && <a href="/posts/new" className="shrink-0 rounded-lg bg-[#171c1d] px-3 py-2 text-sm text-[#75f98a]">Publicar</a>}
            <a href="/sobre-nos" aria-current={currentPath === '/sobre-nos' ? 'page' : undefined} className="shrink-0 rounded-lg bg-[#171c1d] px-3 py-2 text-sm text-zinc-300">Sobre nós</a>
            {user ? <button onClick={logout} className="flex shrink-0 items-center gap-2 rounded-lg bg-[#171c1d] px-3 py-2 text-sm text-zinc-300">{logoutIcon}Sair</button> : <a href="/login" className="flex shrink-0 items-center gap-2 rounded-lg bg-[#171c1d] px-3 py-2 text-sm text-[#75f98a]">{loginIcon}Login</a>}
            </nav>
          </div>
          {children}
        </main>
      </div>
    </div>
  )
}
