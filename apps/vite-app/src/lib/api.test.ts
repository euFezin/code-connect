import { afterEach, describe, expect, it, vi } from 'vitest'
import { apiRequest } from './api'

describe('apiRequest', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    localStorage.clear()
  })

  it('shows a clear service unavailable message when fetch cannot reach the API', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'))

    await expect(apiRequest('/posts')).rejects.toThrow(
      'Não foi possível conectar à API. Confira se o backend está em execução e se VITE_API_URL e CORS estão configurados corretamente.',
    )
  })

  it('preserves aborted requests without reporting an API outage', async () => {
    const abortError = new DOMException('Aborted', 'AbortError')
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(abortError)

    await expect(apiRequest('/posts')).rejects.toBe(abortError)
  })
})
