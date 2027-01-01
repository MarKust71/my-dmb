'use client'

import { FormEvent, useState, useTransition } from 'react'

import { AuthCardWrapper } from '@/components/auth/auth-card-wrapper'
import { FormError } from '@/components/auth/form-error'
import { FormSuccess } from '@/components/auth/form-success'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

type AuthEmailFormProps = {
  header: string
  submitLabel: string
  field: { label: string; type: 'email' | 'password'; autoComplete: string }
  action: (value: string) => Promise<{ error?: string; success?: string }>
}

/** Formularz z jednym polem dla stron otwieranych w sprawie hasła i adresu. */
export const AuthEmailForm = ({
  header,
  submitLabel,
  field,
  action,
}: AuthEmailFormProps) => {
  const [value, setValue] = useState('')
  const [result, setResult] = useState<{ error?: string; success?: string }>({})
  const [isPending, startTransition] = useTransition()

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    setResult({})

    startTransition(async () => setResult(await action(value)))
  }

  return (
    <AuthCardWrapper
      headerLabel={header}
      backButtonLabel="Wróć do logowania"
      backButtonHref="/auth/login"
    >
      <form onSubmit={onSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="auth-value">{field.label}</Label>

          <Input
            id="auth-value"
            type={field.type}
            autoComplete={field.autoComplete}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            disabled={isPending}
            required
          />
        </div>

        <FormError message={result.error ?? ''} />

        <FormSuccess message={result.success ?? ''} />

        <Button type="submit" className="w-full" disabled={isPending}>
          {submitLabel}
        </Button>
      </form>
    </AuthCardWrapper>
  )
}
