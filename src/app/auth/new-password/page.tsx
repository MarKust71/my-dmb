import { setNewPassword } from '@/actions/auth/reset-password'
import { AuthEmailForm } from '@/components/auth/auth-email-form'

type NewPasswordPageProps = {
  searchParams: Promise<{ email?: string; token?: string }>
}

// Nic nie dzieje się przy samym otwarciu linku (skanery poczty też je otwierają)
const NewPasswordPage = async ({ searchParams }: NewPasswordPageProps) => {
  const { email = '', token = '' } = await searchParams

  return (
    <AuthEmailForm
      header="Nowe hasło"
      submitLabel="Zapisz hasło"
      field={{
        label: 'Nowe hasło',
        type: 'password',
        autoComplete: 'new-password',
      }}
      action={setNewPassword.bind(null, email, token)}
    />
  )
}

export default NewPasswordPage
