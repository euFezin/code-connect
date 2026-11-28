import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { PostImageUploader } from './PostImageUploader'

function ImageUploaderHarness() {
  const [file, setFile] = useState<File | null>(null)
  return <PostImageUploader file={file} onFileChange={setFile} />
}

describe('PostImageUploader', () => {
  afterEach(() => vi.restoreAllMocks())

  it('previews the selected image, shows its filename, and removes it', async () => {
    Object.defineProperty(URL, 'createObjectURL', {
      configurable: true,
      value: vi.fn(() => 'blob:project-preview'),
    })
    Object.defineProperty(URL, 'revokeObjectURL', {
      configurable: true,
      value: vi.fn(),
    })
    const user = userEvent.setup()
    render(<ImageUploaderHarness />)

    const image = new File(['image'], 'projeto.png', { type: 'image/png' })
    await user.upload(screen.getByLabelText(/Carregar imagem/), image)

    expect(await screen.findByRole('img', { name: 'Prévia de projeto.png' })).toHaveAttribute(
      'src',
      'blob:project-preview',
    )
    expect(screen.getByText('projeto.png')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Excluir imagem projeto.png' }))
    expect(screen.queryByText('projeto.png')).not.toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Prévia da imagem da publicação (imagem indisponível)' })).toBeInTheDocument()
  })

  it('accepts image selection using its file input', async () => {
    const user = userEvent.setup()
    render(<ImageUploaderHarness />)
    const input = screen.getByLabelText(/Carregar imagem/)
    fireEvent.change(input, {
      target: { files: [new File(['image'], 'preview.webp', { type: 'image/webp' })] },
    })
    await user.click(screen.getByRole('button', { name: 'Excluir imagem preview.webp' }))
    expect(screen.queryByRole('button', { name: 'Excluir imagem preview.webp' })).not.toBeInTheDocument()
  })
})
