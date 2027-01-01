import { verifyEmail } from '@/actions/auth/verify-email'
import { AuthEmailForm } from '@/components/auth/auth-email-form'

type VerifyPageProps = {
  searchParams: Promise<{ email?: string; token?: string }>
}

// Nic nie dzieje się przy samym otwarciu linku (skanery poczty też je otwierają)
const VerifyPage = async ({ searchParams }: VerifyPageProps) => {
  const { email = '', token = '' } = await searchParams

  return (
    <AuthEmailForm
      header="Potwierdź adres e-mail"
      submitLabel="Potwierdź"
      field={{
        label: 'Hasło podane przy rejestracji',
        type: 'password',
        autoComplete: 'current-password',
      }}
      action={verifyEmail.bind(null, email, token)}
    />
  )
}

export default VerifyPage
