import { fireEvent, render, screen, waitFor } from '@testing-library/react'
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

  it('offers standardized tags and sends the selected tag to the backend search', async () => {
    localStorage.clear()
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => [{
        id: 'post-1', title: 'React para todos', content: 'Conteúdo', thumbnailUrl: null, tags: ['React'],
        authorId: 'author-1', authorName: 'Ada', createdAt: new Date().toISOString(), likesCount: 0, commentsCount: 0, likedByMe: false,
      }],
    } as Response)
    render(<SessionProvider><FeedPage /></SessionProvider>)

    const reactFilter = await screen.findByRole('button', { name: 'React' })
    fireEvent.click(reactFilter)
    await waitFor(() => expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('search=React'),
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    ))
    fetchMock.mockRestore()
  })
})
