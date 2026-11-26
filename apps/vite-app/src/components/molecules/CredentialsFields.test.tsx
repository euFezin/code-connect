import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { CredentialsFields } from './CredentialsFields'

describe('CredentialsFields', () => {
  it('renders every configured credential field', () => {
    render(
      <CredentialsFields
        fields={[
          { id: 'email', label: 'Email', type: 'email' },
          { id: 'password', label: 'Senha', type: 'password' },
        ]}
      />,
    )

    expect(screen.getByLabelText('Email')).toHaveAttribute('type', 'email')
    expect(screen.getByLabelText('Senha')).toHaveAttribute('type', 'password')
  })
})
