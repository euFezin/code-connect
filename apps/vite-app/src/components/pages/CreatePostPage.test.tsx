import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { SessionProvider } from '../../contexts/SessionContext'
import { setAccessToken } from '../../lib/api'
import { CreatePostPage } from './CreatePostPage'

describe('CreatePostPage', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    localStorage.clear()
  })

  it('redirects guests toward login or registration and hides the publishing form', async () => {
    localStorage.clear()
    render(<SessionProvider><CreatePostPage /></SessionProvider>)

    expect(await screen.findByRole('link', { name: 'Fazer login' })).toHaveAttribute('href', '/login')
    expect(screen.getByRole('link', { name: 'criar cadastro' })).toHaveAttribute('href', '/cadastro')
    expect(screen.queryByRole('button', { name: /Publicar/ })).not.toBeInTheDocument()
  })

  it('lets an authenticated author select an image and remove it before publishing', async () => {
    Object.defineProperty(URL, 'createObjectURL', {
      configurable: true,
      value: vi.fn(() => 'blob:create-post-preview'),
    })
    Object.defineProperty(URL, 'revokeObjectURL', {
      configurable: true,
      value: vi.fn(),
    })
    localStorage.clear()
    setAccessToken('test-token')
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ id: 'author-id', name: 'Ada', email: 'ada@example.com' }),
    } as Response)
    const user = userEvent.setup()
    render(<SessionProvider><CreatePostPage /></SessionProvider>)

    expect(await screen.findByRole('textbox', { name: 'Nome do projeto' })).toBeInTheDocument()
    expect(screen.queryByRole('textbox', { name: 'Tags' })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'React' }))
    expect(screen.getByRole('button', { name: /React/ })).toHaveAttribute('aria-pressed', 'true')
    const file = new File(['image'], 'portfolio.png', { type: 'image/png' })
    await user.upload(screen.getByLabelText(/Carregar imagem/), file)

    expect(await screen.findByRole('img', { name: 'Prévia de portfolio.png' })).toBeInTheDocument()
    expect(screen.getByText('portfolio.png')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Excluir imagem portfolio.png' }))
    expect(screen.queryByText('portfolio.png')).not.toBeInTheDocument()
  })
})
