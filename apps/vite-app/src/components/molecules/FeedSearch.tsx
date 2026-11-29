type FeedSearchProps = { value: string; onChange: (value: string) => void; onSearch: () => void }

export function FeedSearch({ value, onChange, onSearch }: FeedSearchProps) {
  return (
    <div className="flex h-12 items-center gap-3 rounded bg-[#171c1d] px-4 text-zinc-400 focus-within:ring-2 focus-within:ring-[#75f98a]">
      <label className="sr-only" htmlFor="feed-search">Buscar posts</label>
      <input
        id="feed-search"
        className="w-full bg-transparent text-lg text-zinc-100 outline-none placeholder:text-zinc-400"
        type="search"
        placeholder="Digite o que você procura"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => { if (event.key === 'Enter') onSearch() }}
      />
      <button type="button" aria-label="Buscar posts" onClick={onSearch} className="grid h-9 w-9 shrink-0 place-items-center rounded hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#75f98a]">
        <img src="/search_large.png" alt="" aria-hidden="true" className="h-6 w-6 object-contain" />
      </button>
    </div>
  )
}
