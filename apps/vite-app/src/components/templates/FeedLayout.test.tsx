import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SessionProvider } from '../../contexts/SessionContext'
import { FeedLayout } from './FeedLayout'

describe('FeedLayout', () => {
  it('shows feed navigation and login for a guest', async () => {
    localStorage.clear()
    const { container } = render(<SessionProvider><FeedLayout><h1>Publicações</h1></FeedLayout></SessionProvider>)

    const loginLinks = await screen.findAllByRole('link', { name: 'Login' })
    expect(loginLinks[0]).toHaveAttribute('href', '/login')
    expect(screen.getByRole('link', { name: 'Sobre nós' })).toHaveAttribute('href', '/sobre-nos')
    expect(container.querySelector('a[href="/feed"]')).toBeInTheDocument()
    expect(container.querySelector('img[src="/account_circle%20(1).png"]')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Publicações' })).toBeInTheDocument()
  })
})
