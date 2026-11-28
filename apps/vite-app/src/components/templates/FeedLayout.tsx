import type { ReactNode } from 'react'
import { useSession } from '../../contexts/SessionContext'

type FeedLayoutProps = { children: ReactNode }

export function FeedLayout({ children }: FeedLayoutProps) {
  const { user, logout } = useSession()
  return (
    <div className="min-h-screen bg-[#030d10] text-zinc-100">
      <div className="mx-auto flex min-h-screen max-w-[1280px] gap-6 px-4 py-5 lg:px-8">
        <aside className="hidden w-44 shrink-0 flex-col rounded-xl bg-[#171c1d] px-3 py-5 sm:flex">
          <a href="/feed" className="mb-12 text-center text-xl font-bold leading-5"><span className="text-[#75f98a]">◉</span> code<br />connect</a>
          {user && <a href="/posts/new" className="mb-7 rounded-lg border border-[#75f98a] px-3 py-3 text-center text-[#75f98a] hover:bg-[#75f98a]/10">Publicar</a>}
          <a href="/feed" className="rounded-lg px-3 py-3 text-center hover:bg-white/5">▤<br />Feed</a>
          {user ? (
            <a href="/perfil" className="rounded-lg px-3 py-3 text-center hover:bg-white/5">●<br />Perfil</a>
          ) : (
            <span aria-disabled="true" className="cursor-not-allowed rounded-lg px-3 py-3 text-center text-zinc-600">●<br />Perfil</span>
          )}
          <span aria-disabled="true" className="cursor-not-allowed rounded-lg px-3 py-3 text-center text-zinc-600">ⓘ<br />Sobre nós</span>
          <div className="mt-auto border-t border-white/10 pt-4 text-center text-sm">
            {user ? <button className="w-full rounded px-3 py-2 text-zinc-300 hover:bg-white/5" onClick={logout}>Sair</button> : <a className="block rounded px-3 py-2 text-zinc-300 hover:bg-white/5" href="/login">Login</a>}
          </div>
        </aside>
        <main className="min-w-0 flex-1">
          <div className="mb-4 flex items-center justify-between sm:hidden">
            <a href="/feed" className="font-bold"><span className="text-[#75f98a]">◉</span> code connect</a>
            {user ? <button onClick={logout} className="text-sm text-zinc-300">Sair</button> : <a href="/login" className="text-sm text-[#75f98a]">Login</a>}
          </div>
          {children}
        </main>
      </div>
    </div>
  )
}
