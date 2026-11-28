import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SessionProvider } from '../../contexts/SessionContext'
import { CreatePostPage } from './CreatePostPage'

describe('CreatePostPage', () => {
  it('asks guests to sign in before publishing', async () => {
    localStorage.clear()
    render(<SessionProvider><CreatePostPage /></SessionProvider>)

    expect(await screen.findByRole('link', { name: 'Fazer login' })).toHaveAttribute('href', '/login')
    expect(screen.queryByRole('button', { name: 'Publicar' })).not.toBeInTheDocument()
  })
})
