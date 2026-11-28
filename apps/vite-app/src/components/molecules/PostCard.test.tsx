import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { PostCard } from './PostCard'
import type { Post } from '../../types/feed'

const post: Post = {
  id: 'post-1', title: 'Acessibilidade na web', content: 'Um post sobre acessibilidade.',
  thumbnailUrl: null, tags: ['A11y'], authorId: 'user-1', authorName: 'Ada',
  createdAt: new Date().toISOString(), likesCount: 2, commentsCount: 3, likedByMe: false,
}

describe('PostCard', () => {
  it('shows a public post and prevents guests from liking it', () => {
    render(<PostCard post={post} canInteract={false} onLike={vi.fn()} />)

    expect(screen.getByRole('link', { name: 'Acessibilidade na web' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Curtir post (2)' })).toBeDisabled()
    expect(screen.getByRole('link', { name: 'Ver comentários (3)' })).toHaveAttribute('href', '/posts/post-1#comments')
  })
})
