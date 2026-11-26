import { SocialLoginLink } from '../atoms/SocialLoginLink'

const providers = [
  { provider: 'Github', label: 'Github', image: '/Github.png' },
  { provider: 'Google', label: 'Gmail', image: '/Google.png' },
] as const

export function SocialLoginOptions() {
  return (
    <div className="flex justify-center gap-3">
      {providers.map((provider) => (
        <SocialLoginLink key={provider.provider} {...provider} />
      ))}
    </div>
  )
}
