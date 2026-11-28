import type { FormEvent } from 'react'
import { AuthForm } from '../organisms/AuthForm'
import { AuthLayout } from '../templates/AuthLayout'

const registrationFields = [
  { id: 'name', label: 'Nome', type: 'text' as const, placeholder: 'Nome completo', autoComplete: 'name' },
  { id: 'email', label: 'Email', type: 'email' as const, placeholder: 'Digite seu email', autoComplete: 'email' },
  { id: 'password', label: 'Senha', type: 'password' as const, placeholder: '******', autoComplete: 'new-password' },
]

type RegistrationPageProps = { onSubmit?: (event: FormEvent<HTMLFormElement>) => void; error?: string }

export function RegistrationPage({ onSubmit, error }: RegistrationPageProps) {
  return (
    <AuthLayout bannerSrc="/IMG2_Desktop.jpg" bannerAlt="Profissional trabalhando diante de telas digitais">
      <AuthForm
        title="Cadastro"
        description="Olá! Preencha seus dados."
        fields={registrationFields}
        submitLabel="Cadastrar"
        onSubmit={onSubmit}
        error={error}
        showLoginOptions
        showSocialOptions
        forgotPasswordHref={null}
      >
        <p className="inline text-sm text-zinc-200">Já tem conta? </p>
        <a className="font-medium text-[#75f98a] hover:text-[#a5ffb1]" href="/login">
          Faça seu login! <span aria-hidden="true">↪</span>
        </a>
      </AuthForm>
    </AuthLayout>
  )
}
