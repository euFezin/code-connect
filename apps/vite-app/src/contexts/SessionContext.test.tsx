import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SessionProvider, useSession } from './SessionContext'

function SessionStatus() {
  const { user, isLoading } = useSession()
  return <p>{isLoading ? 'loading' : user ? user.name : 'guest'}</p>
}

describe('SessionProvider', () => {
  it('starts as a guest when there is no saved token', async () => {
    localStorage.clear()
    render(<SessionProvider><SessionStatus /></SessionProvider>)

    expect(await screen.findByText('guest')).toBeInTheDocument()
  })
})
