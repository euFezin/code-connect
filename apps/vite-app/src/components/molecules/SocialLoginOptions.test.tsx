import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SocialLoginOptions } from './SocialLoginOptions'

describe('SocialLoginOptions', () => {
  it('offers GitHub and Google sign-in choices', () => {
    render(<SocialLoginOptions />)

    expect(screen.getByRole('link', { name: 'Entrar com Github' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Entrar com Gmail' })).toBeInTheDocument()
  })
})
