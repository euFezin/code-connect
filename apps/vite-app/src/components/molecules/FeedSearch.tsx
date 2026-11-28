type FeedSearchProps = { value: string; onChange: (value: string) => void }

export function FeedSearch({ value, onChange }: FeedSearchProps) {
  return (
    <label className="flex h-12 items-center gap-3 rounded bg-[#171c1d] px-4 text-zinc-400">
      <span aria-hidden="true" className="text-2xl">⌕</span>
      <span className="sr-only">Buscar posts</span>
      <input
        className="w-full bg-transparent text-lg text-zinc-100 outline-none placeholder:text-zinc-400"
        type="search"
        placeholder="Digite o que você procura"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  )
}
