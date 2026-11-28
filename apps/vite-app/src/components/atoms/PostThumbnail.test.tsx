import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PostThumbnail } from './PostThumbnail'

describe('PostThumbnail', () => {
  it('renders an accessible placeholder when the thumbnail is missing', () => {
    render(<PostThumbnail src={null} alt="Post sobre React" />)

    expect(screen.getByRole('img', { name: 'Post sobre React (imagem indisponível)' })).toBeInTheDocument()
  })
})
