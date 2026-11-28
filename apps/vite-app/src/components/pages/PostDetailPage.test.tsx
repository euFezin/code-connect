import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { SessionProvider } from '../../contexts/SessionContext'
import { PostDetailPage } from './PostDetailPage'

describe('PostDetailPage', () => {
  it('provides navigation back to the feed while loading a public post', () => {
    localStorage.clear()
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        id: 'post-123', title: 'Post de teste', content: 'Conteúdo', thumbnailUrl: null,
        tags: [], authorId: 'user-1', authorName: 'Ada', createdAt: new Date().toISOString(),
        likesCount: 0, commentsCount: 0, likedByMe: false, comments: [],
      }),
    } as Response)
    render(<SessionProvider><PostDetailPage postId="post-123" /></SessionProvider>)

    expect(screen.getByRole('link', { name: '← Voltar ao feed' })).toHaveAttribute('href', '/feed')
    fetchMock.mockRestore()
  })
})
