import { LoginPage } from './components/pages/LoginPage'
import { RegistrationPage } from './components/pages/RegistrationPage'

function App() {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => event.preventDefault()
  return window.location.pathname === '/cadastro'
    ? <RegistrationPage onSubmit={handleSubmit} />
    : <LoginPage onSubmit={handleSubmit} />
}

export default App
