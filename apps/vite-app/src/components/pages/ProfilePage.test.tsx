import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { SessionProvider } from '../../contexts/SessionContext'
import { setAccessToken } from '../../lib/api'
import { ProfilePage } from './ProfilePage'

describe('ProfilePage', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    localStorage.clear()
  })

  it('loads and displays the authenticated user’s publications', async () => {
    localStorage.clear()
    setAccessToken('test-token')
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input)
      const body = url.endsWith('/users/me')
        ? { id: 'author-id', name: 'Ada', email: 'ada@example.com' }
        : [{
            id: 'my-post',
            title: 'Meu projeto',
            content: 'Uma publicação minha.',
            thumbnailUrl: null,
            tags: ['React'],
            authorId: 'author-id',
            authorName: 'Ada',
            createdAt: new Date().toISOString(),
            likesCount: 0,
            commentsCount: 0,
            likedByMe: false,
          }]
      return { ok: true, status: 200, json: async () => body } as Response
    })

    render(<SessionProvider><ProfilePage /></SessionProvider>)

    expect(await screen.findByRole('link', { name: 'Meu projeto' })).toBeInTheDocument()
    expect(screen.getByText('Minhas publicações')).toBeInTheDocument()
    expect(globalThis.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/posts/mine'),
      expect.objectContaining({ headers: expect.any(Headers) }),
    )
  })
})
