import type { FormEvent, ReactNode } from 'react'
import { AuthDivider } from '../atoms/AuthDivider'
import { PrimaryButton } from '../atoms/PrimaryButton'
import { CredentialsFields, type AuthField } from '../molecules/CredentialsFields'
import { LoginOptions } from '../molecules/LoginOptions'
import { SocialLoginOptions } from '../molecules/SocialLoginOptions'

type AuthFormProps = {
  title: string
  description: string
  fields: AuthField[]
  submitLabel: string
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void
  children?: ReactNode
  showLoginOptions?: boolean
  showSocialOptions?: boolean
  forgotPasswordHref?: string | null
  error?: string
}

export function AuthForm({
  title,
  description,
  fields,
  submitLabel,
  onSubmit,
  children,
  showLoginOptions = false,
  showSocialOptions = true,
  forgotPasswordHref,
  error,
}: AuthFormProps) {
  return (
    <section aria-labelledby="auth-title" className="w-full max-w-md">
      <h1 id="auth-title" className="text-3xl font-bold tracking-tight text-zinc-100">
        {title}
      </h1>
      <p className="mt-5 text-lg text-zinc-200">{description}</p>

      <form className="mt-8 grid gap-5" onSubmit={onSubmit}>
        <CredentialsFields fields={fields} />
        {showLoginOptions && <LoginOptions forgotPasswordHref={forgotPasswordHref} />}
        {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
        <PrimaryButton type="submit">
          {submitLabel}
          <span aria-hidden="true">→</span>
        </PrimaryButton>
      </form>

      {showSocialOptions && <div className="mt-8 grid gap-2">
        <AuthDivider>ou entre com outras contas</AuthDivider>
        <SocialLoginOptions />
      </div>}

      {children && <div className="mt-5 text-center">{children}</div>}
    </section>
  )
}
