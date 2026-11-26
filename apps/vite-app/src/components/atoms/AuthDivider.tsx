type AuthDividerProps = { children: string }

export function AuthDivider({ children }: AuthDividerProps) {
  return (
    <div className="flex items-center gap-4 text-xs text-zinc-200">
      <span aria-hidden="true" className="h-px flex-1 bg-zinc-500" />
      <span>{children}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-zinc-500" />
    </div>
  )
}
