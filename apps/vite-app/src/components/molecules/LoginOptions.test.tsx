import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { LoginOptions } from './LoginOptions'

describe('LoginOptions', () => {
  it('allows the user to toggle remember me and access password recovery', async () => {
    const user = userEvent.setup()
    render(<LoginOptions />)

    const remember = screen.getByRole('checkbox', { name: 'Lembrar-me' })
    expect(remember).toBeChecked()
    await user.click(remember)
    expect(remember).not.toBeChecked()
    expect(screen.getByRole('link', { name: 'Esqueci a senha' })).toHaveAttribute(
      'href',
      '#forgot-password',
    )
  })
})
