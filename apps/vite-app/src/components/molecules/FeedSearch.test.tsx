import { render, screen } from '@testing-library/react'
import { fireEvent } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { FeedSearch } from './FeedSearch'

describe('FeedSearch', () => {
  it('sends the query text to its owner', () => {
    const onChange = vi.fn()
    render(<FeedSearch value="" onChange={onChange} />)

    fireEvent.change(screen.getByRole('searchbox', { name: 'Buscar posts' }), { target: { value: 'React' } })
    expect(onChange).toHaveBeenCalledWith('React')
  })
})
