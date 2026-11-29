import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SessionProvider } from '../../contexts/SessionContext'
import { AboutPage } from './AboutPage'

describe('AboutPage', () => {
  it('displays the public about content with justified text', async () => {
    localStorage.clear()
    render(<SessionProvider><AboutPage /></SessionProvider>)

    expect(await screen.findByRole('heading', { name: 'Bem-vindo ao CodeConnect!' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Nossa Missão' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Junte-se a Nós!' })).toBeInTheDocument()
    expect(screen.getByText(/No coração da revolução digital/)).toHaveClass('text-justify')
    expect(screen.getByText(/Estamos animados para ter você conosco/)).toHaveClass('text-justify')
  })
})
