import { POST_TAGS } from '../../lib/post-tags'

type PostTagPickerProps = {
  selectedTags: string[]
  onChange: (tags: string[]) => void
  maxTags?: number
}

export function PostTagPicker({ selectedTags, onChange, maxTags = 8 }: PostTagPickerProps) {
  function toggleTag(tag: string) {
    if (selectedTags.includes(tag)) {
      onChange(selectedTags.filter((item) => item !== tag))
    } else if (selectedTags.length < maxTags) {
      onChange([...selectedTags, tag])
    }
  }

  return (
    <fieldset className="grid gap-3">
      <legend className="text-sm text-zinc-200">Tags <span className="text-zinc-400">(escolha até {maxTags})</span></legend>
      <div className="flex flex-wrap gap-2" aria-label="Tags disponíveis">
        {POST_TAGS.map((tag) => {
          const isSelected = selectedTags.includes(tag)
          const isDisabled = !isSelected && selectedTags.length >= maxTags
          return (
            <button
              key={tag}
              type="button"
              aria-pressed={isSelected}
              disabled={isDisabled}
              onClick={() => toggleTag(tag)}
              className={`rounded-full border px-3 py-1.5 text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#75f98a] disabled:cursor-not-allowed disabled:opacity-40 ${isSelected ? 'border-[#75f98a] bg-[#75f98a]/15 text-[#9cffaa]' : 'border-white/15 bg-[#0e1415] text-zinc-300 hover:border-[#75f98a]/60 hover:text-white'}`}
            >
              {isSelected && <span aria-hidden="true" className="mr-1">✓</span>}{tag}
            </button>
          )
        })}
      </div>
      <p className="text-xs text-zinc-500">Selecionadas: {selectedTags.length}/{maxTags}</p>
    </fieldset>
  )
}
