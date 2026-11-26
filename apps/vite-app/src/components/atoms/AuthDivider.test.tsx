import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AuthDivider } from './AuthDivider'

describe('AuthDivider', () => {
  it('announces the alternate authentication label', () => {
    render(<AuthDivider>ou entre com outras contas</AuthDivider>)

    expect(screen.getByText('ou entre com outras contas')).toBeInTheDocument()
  })
})
