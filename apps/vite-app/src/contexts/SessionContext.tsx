import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { apiRequest, getAccessToken, setAccessToken, type ApiUser } from '../lib/api'

type SessionContextValue = {
  user: ApiUser | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
}

const SessionContext = createContext<SessionContextValue | null>(null)

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<ApiUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const logout = useCallback(() => {
    setAccessToken(null)
    setUser(null)
    setIsLoading(false)
  }, [])

  useEffect(() => {
    const token = getAccessToken()
    if (!token) {
      setIsLoading(false)
      return
    }
    apiRequest<ApiUser>('/users/me')
      .then(setUser)
      .catch(logout)
      .finally(() => setIsLoading(false))
  }, [logout])

  const login = useCallback(async (email: string, password: string) => {
    const result = await apiRequest<{ accessToken: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
    setAccessToken(result.accessToken)
    setUser(await apiRequest<ApiUser>('/users/me'))
  }, [])

  const register = useCallback(async (name: string, email: string, password: string) => {
    await apiRequest<ApiUser>('/users', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    })
    await login(email, password)
  }, [login])

  const value = useMemo(() => ({ user, isLoading, login, register, logout }), [user, isLoading, login, register, logout])
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}

export function useSession() {
  const context = useContext(SessionContext)
  if (!context) throw new Error('useSession must be used within SessionProvider')
  return context
}
