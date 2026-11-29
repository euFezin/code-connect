import { useState } from 'react'
import type { FormEvent } from 'react'
import { SessionProvider, useSession } from './contexts/SessionContext'
import { CreatePostPage } from './components/pages/CreatePostPage'
import { AboutPage } from './components/pages/AboutPage'
import { FeedPage } from './components/pages/FeedPage'
import { LoginPage } from './components/pages/LoginPage'
import { PostDetailPage } from './components/pages/PostDetailPage'
import { ProfilePage } from './components/pages/ProfilePage'
import { RegistrationPage } from './components/pages/RegistrationPage'

function AppRoutes() {
  const { login, register, isLoading } = useSession()
  const [authError, setAuthError] = useState('')

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setAuthError('')
    try {
      await login(String(form.get('email')), String(form.get('password')))
      window.location.assign('/feed')
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : 'Não foi possível entrar')
    }
  }

  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setAuthError('')
    try {
      await register(String(form.get('name')), String(form.get('email')), String(form.get('password')))
      window.location.assign('/feed')
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : 'Não foi possível criar a conta')
    }
  }

  if (isLoading) return <main className="grid min-h-screen place-items-center bg-[#030d10] text-zinc-300">Carregando…</main>
  const path = window.location.pathname
  if (path === '/sobre-nos') return <AboutPage />
  if (path === '/feed') return <FeedPage />
  if (path === '/cadastro') return <RegistrationPage onSubmit={handleRegister} error={authError} />
  if (path === '/posts/new') return <CreatePostPage />
  if (path === '/perfil') return <ProfilePage />
  const postMatch = path.match(/^\/posts\/([^/]+)$/)
  if (postMatch) return <PostDetailPage postId={decodeURIComponent(postMatch[1])} />
  return <LoginPage onSubmit={handleLogin} error={authError} />
}

function App() {
  return <SessionProvider><AppRoutes /></SessionProvider>
}

export default App
