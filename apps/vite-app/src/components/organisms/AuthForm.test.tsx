import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { AuthForm } from './AuthForm'

describe('AuthForm', () => {
  it('collects credentials and submits the configured form', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn((event: React.FormEvent<HTMLFormElement>) =>
      event.preventDefault(),
    )
    render(
      <AuthForm
        title="Login"
        description="Acesse sua conta"
        fields={[{ id: 'email', label: 'Email', type: 'email' }]}
        submitLabel="Entrar"
        onSubmit={onSubmit}
      />,
    )

    await user.type(screen.getByLabelText('Email'), 'dev@example.com')
    await user.click(screen.getByRole('button', { name: 'Entrar' }))

    expect(onSubmit).toHaveBeenCalledOnce()
  })
})
