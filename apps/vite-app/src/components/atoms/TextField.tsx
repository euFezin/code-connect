type TextFieldProps = {
  id: string
  label: string
  type?: 'text' | 'email' | 'password'
  placeholder?: string
  autoComplete?: string
}

export function TextField({
  id,
  label,
  type = 'text',
  placeholder,
  autoComplete,
}: TextFieldProps) {
  return (
    <div className="grid gap-2">
      <label className="text-sm font-medium text-zinc-200" htmlFor={id}>
        {label}
      </label>
      <input
        className="h-10 w-full rounded bg-zinc-400 px-3 text-sm text-zinc-950 outline-none transition placeholder:text-zinc-600 focus:ring-2 focus:ring-emerald-400"
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required
      />
    </div>
  )
}
