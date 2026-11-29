import { render, screen } from '@testing-library/react'
import { fireEvent } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { FeedSearch } from './FeedSearch'

describe('FeedSearch', () => {
  it('sends the query text to its owner', () => {
    const onChange = vi.fn()
    render(<FeedSearch value="" onChange={onChange} onSearch={() => undefined} />)

    fireEvent.change(screen.getByRole('searchbox', { name: 'Buscar posts' }), { target: { value: 'React' } })
    expect(onChange).toHaveBeenCalledWith('React')
  })

  it('starts a search when the icon button is activated', () => {
    const onSearch = vi.fn()
    render(<FeedSearch value="React" onChange={() => undefined} onSearch={onSearch} />)

    screen.getByRole('button', { name: 'Buscar posts' }).click()
    expect(onSearch).toHaveBeenCalledOnce()
  })
})
