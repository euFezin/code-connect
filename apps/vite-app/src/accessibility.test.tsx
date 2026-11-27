import { render } from '@testing-library/react'
import { axe } from 'jest-axe'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { LoginPage } from './components/pages/LoginPage'
import { RegistrationPage } from './components/pages/RegistrationPage'

const wcagAa = {
  runOnly: {
    type: 'tag' as const,
    values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'],
  },
}

describe('WCAG 2.1 AA accessibility', () => {
  it('checks the login page for automated accessibility violations', async () => {
    const { container } = render(<LoginPage />)

    expect(await axe(container, wcagAa)).toHaveNoViolations()
  })

  it('checks the registration page for automated accessibility violations', async () => {
    const { container } = render(<RegistrationPage />)

    expect(await axe(container, wcagAa)).toHaveNoViolations()
  })

  it('declares Portuguese as the document language', () => {
    const html = readFileSync('index.html', 'utf8')

    expect(html).toMatch(/<html[^>]*lang=["']pt-BR["']/i)
  })
})
