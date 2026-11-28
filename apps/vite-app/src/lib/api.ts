export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'
const tokenKey = 'code-connect-access-token'

export type ApiUser = { id: string; name: string; email: string }

export function getAccessToken() {
  return localStorage.getItem(tokenKey)
}

export function setAccessToken(token: string | null) {
  if (token) localStorage.setItem(tokenKey, token)
  else localStorage.removeItem(tokenKey)
}

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers)
  if (init.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json')
  const token = getAccessToken()
  if (token) headers.set('Authorization', `Bearer ${token}`)

  let response: Response
  try {
    response = await fetch(`${API_URL}${path}`, { ...init, headers })
  } catch (reason) {
    if (
      typeof reason === 'object' &&
      reason !== null &&
      'name' in reason &&
      reason.name === 'AbortError'
    ) {
      throw reason
    }
    throw new Error(
      'Não foi possível conectar à API. Confira se o backend está em execução e se VITE_API_URL e CORS estão configurados corretamente.',
    )
  }
  if (!response.ok) {
    const errorBody = await response.json().catch(() => null)
    const message = Array.isArray(errorBody?.message)
      ? errorBody.message.join(', ')
      : errorBody?.message ?? `Falha na solicitação (${response.status})`
    throw new Error(message)
  }
  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}
