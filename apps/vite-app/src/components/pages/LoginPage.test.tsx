import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LoginPage } from './LoginPage'

describe('LoginPage', () => {
  it('presents the login fields, social providers, and signup path', () => {
    render(<LoginPage />)

    expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument()
    expect(screen.getByLabelText('Email ou usuário')).toBeInTheDocument()
    expect(screen.getByLabelText('Senha')).toHaveAttribute('type', 'password')
    expect(screen.getByRole('link', { name: 'Entrar com Github' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Entrar com Gmail' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Crie seu cadastro/ })).toHaveAttribute(
      'href',
      '/cadastro',
    )
  })
})
