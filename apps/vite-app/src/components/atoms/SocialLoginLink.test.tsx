import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SocialLoginLink } from './SocialLoginLink'

describe('SocialLoginLink', () => {
  it('provides an accessible provider link', () => {
    render(<SocialLoginLink provider="Github" image="/Github.png" label="Github" />)

    expect(screen.getByRole('link', { name: 'Entrar com Github' })).toHaveAttribute(
      'href',
      '/auth/github',
    )
  })
})
