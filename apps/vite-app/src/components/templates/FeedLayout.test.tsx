import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SessionProvider } from '../../contexts/SessionContext'
import { FeedLayout } from './FeedLayout'

describe('FeedLayout', () => {
  it('shows feed navigation and login for a guest', async () => {
    localStorage.clear()
    render(<SessionProvider><FeedLayout><h1>Publicações</h1></FeedLayout></SessionProvider>)

    const loginLinks = await screen.findAllByRole('link', { name: 'Login' })
    expect(loginLinks[0]).toHaveAttribute('href', '/login')
    expect(screen.getByRole('heading', { name: 'Publicações' })).toBeInTheDocument()
  })
})
