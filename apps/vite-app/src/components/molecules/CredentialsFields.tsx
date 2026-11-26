import { TextField } from '../atoms/TextField'

export type AuthField = {
  id: string
  label: string
  type?: 'text' | 'email' | 'password'
  placeholder?: string
  autoComplete?: string
}

type CredentialsFieldsProps = { fields: AuthField[] }

export function CredentialsFields({ fields }: CredentialsFieldsProps) {
  return (
    <div className="grid gap-4">
      {fields.map((field) => (
        <TextField key={field.id} {...field} />
      ))}
    </div>
  )
}
