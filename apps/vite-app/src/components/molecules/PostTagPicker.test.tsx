import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it } from 'vitest'
import { PostTagPicker } from './PostTagPicker'

function StatefulPicker() {
  const [tags, setTags] = useState<string[]>([])
  return <PostTagPicker selectedTags={tags} onChange={setTags} maxTags={2} />
}

describe('PostTagPicker', () => {
  it('lets the author select standardized tags and enforces the selection limit', async () => {
    const user = userEvent.setup()
    render(<StatefulPicker />)

    await user.click(screen.getByRole('button', { name: 'React' }))
    await user.click(screen.getByRole('button', { name: 'TypeScript' }))

    expect(screen.getByRole('button', { name: /React/ })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'JavaScript' })).toBeDisabled()
    expect(screen.getByText('Selecionadas: 2/2')).toBeInTheDocument()
  })
})
