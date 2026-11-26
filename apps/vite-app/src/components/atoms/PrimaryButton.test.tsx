import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PrimaryButton } from './PrimaryButton'

describe('PrimaryButton', () => {
  it('renders an actionable button with its label', () => {
    render(<PrimaryButton type="submit">Entrar</PrimaryButton>)

    expect(screen.getByRole('button', { name: 'Entrar' })).toHaveAttribute(
      'type',
      'submit',
    )
  })
})
