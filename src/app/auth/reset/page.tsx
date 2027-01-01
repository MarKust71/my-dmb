import { requestPasswordReset } from '@/actions/auth/reset-password'
import { AuthEmailForm } from '@/components/auth/auth-email-form'

const ResetPage = () => (
  <AuthEmailForm
    header="Ustaw lub zresetuj hasło"
    submitLabel="Wyślij link"
    field={{ label: 'E-mail', type: 'email', autoComplete: 'email' }}
    action={requestPasswordReset}
  />
)

export default ResetPage
