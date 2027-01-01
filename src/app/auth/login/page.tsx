import { LoginForm } from '@/components/auth/login-form'

// Błędy logowania przez zewnętrznych dostawców wracają w adresie
const ERRORS: Record<string, string> = {
  OAuthAccountNotLinked:
    'Konto z tym adresem już istnieje. Zaloguj się hasłem lub przez Google.',
  AccessDenied:
    'Nie udało się zalogować: dostawca nie potwierdził adresu e-mail.',
}

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>
}

const LoginPage = async ({ searchParams }: LoginPageProps) => {
  const { error } = await searchParams

  return (
    <LoginForm
      initialError={
        error &&
        (ERRORS[error] ?? 'Logowanie nie powiodło się. Spróbuj ponownie.')
      }
    />
  )
}

export default LoginPage
