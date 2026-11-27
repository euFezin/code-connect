import type { FormEvent } from 'react'
import { AuthForm } from '../organisms/AuthForm'
import { AuthLayout } from '../templates/AuthLayout'

const loginFields = [
  {
    id: 'identifier',
    label: 'Email ou usuário',
    type: 'text' as const,
    placeholder: 'usuario123',
    autoComplete: 'username',
  },
  {
    id: 'password',
    label: 'Senha',
    type: 'password' as const,
    placeholder: 'Digite sua senha',
    autoComplete: 'current-password',
  },
]

type LoginPageProps = {
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void
}

export function LoginPage({ onSubmit }: LoginPageProps) {
  return (
    <AuthLayout
      bannerSrc="/IMG2_Desktop.jpg"
      bannerAlt="Profissional trabalhando em uma interface digital"
    >
      <AuthForm
        title="Login"
        description="Boas-vindas! Faça seu login."
        fields={loginFields}
        submitLabel="Login"
        onSubmit={onSubmit}
        showLoginOptions
      >
        <p className="text-sm text-zinc-200">Ainda não tem conta?</p>
        <a
          className="mt-2 inline-flex items-center gap-2 font-medium text-[#75f98a] hover:text-[#a5ffb1]"
          href="/cadastro"
        >
          Crie seu cadastro! <span aria-hidden="true">▣</span>
        </a>
      </AuthForm>
    </AuthLayout>
  )
}
