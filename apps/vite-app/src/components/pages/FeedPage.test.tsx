import { render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { SessionProvider } from '../../contexts/SessionContext'
import { FeedPage } from './FeedPage'

describe('FeedPage', () => {
  it('loads the public feed from the backend', async () => {
    localStorage.clear()
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true, status: 200, json: async () => [],
    } as Response)
    render(<SessionProvider><FeedPage /></SessionProvider>)

    expect(await screen.findByText('Nenhum post encontrado.')).toBeInTheDocument()
    await waitFor(() => expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/posts?sort=recent'),
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    ))
    fetchMock.mockRestore()
  })
})
