type LoginOptionsProps = {
  forgotPasswordHref?: string | null
  defaultRemember?: boolean
}

export function LoginOptions({
  forgotPasswordHref = '#forgot-password',
  defaultRemember = true,
}: LoginOptionsProps) {
  return (
    <div className="flex items-center justify-between text-sm text-zinc-400">
      <label className="flex cursor-pointer items-center gap-2">
        <input
          className="h-5 w-5 accent-[#75f98a]"
          type="checkbox"
          name="remember"
          defaultChecked={defaultRemember}
        />
        <span>Lembrar-me</span>
      </label>
      {forgotPasswordHref && <a
        className="text-zinc-300 underline underline-offset-2 hover:text-white"
        href={forgotPasswordHref}
      >
        Esqueci a senha
      </a>}
    </div>
  )
}
