import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AuthLayout } from './AuthLayout'

describe('AuthLayout', () => {
  it('shows the configurable banner and page content', () => {
    render(
      <AuthLayout bannerSrc="/banner.png" bannerAlt="Team at work">
        <h1>Login</h1>
      </AuthLayout>,
    )

    expect(screen.getByRole('img', { name: 'Team at work' })).toHaveAttribute(
      'src',
      '/banner.png',
    )
    expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Explorar o feed sem entrar' })).toHaveAttribute('href', '/feed')
  })
})
