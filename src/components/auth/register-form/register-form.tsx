'use client'

import { useForm, UseFormReturn } from 'react-hook-form'
import * as z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState, useTransition } from 'react'

import { AuthCardWrapper } from '@/components/auth/auth-card-wrapper'
import { RegisterSchema } from '@/schemas'
import { Form } from '@/components/ui/form'
import { AuthFormField } from '@/components/auth/auth-form-field'
import { Button } from '@/components/ui/button'
import { FormError } from '@/components/auth/form-error'
import { register } from '@/actions/auth/register'
import { FormSuccess } from '@/components/auth/form-success'

export const RegisterForm = () => {
  const [error, setError] = useState<string | undefined>('')
  const [success, setSuccess] = useState<string | undefined>('')
  const [isPending, startTransition] = useTransition()

  const form = useForm<z.infer<typeof RegisterSchema>>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  })

  const onSubmit = (values: z.infer<typeof RegisterSchema>) => {
    setError('')
    setSuccess('')

    startTransition(() => {
      register(values).then((data) => {
        setError(data.error)
        setSuccess(data.success)
      })
    })
  }

  return (
    <AuthCardWrapper
      headerLabel={'Załóż konto'}
      backButtonLabel={'Masz już konto? Zaloguj się'}
      backButtonHref={'/auth/login'}
      showSocialButtons
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className={'space-y-6'}>
          <div className={'space-y-4'}>
            <AuthFormField
              name={'name'}
              label={'Imię i nazwisko'}
              placeholder={'Jan Kowalski'}
              type={'text'}
              control={form.control}
              disabled={isPending}
            />

            <AuthFormField
              name={'email'}
              label={'E-mail'}
              placeholder={'jan.kowalski@example.com'}
              type={'email'}
              control={form.control}
              disabled={isPending}
            />

            <AuthFormField
              name={'password'}
              label={'Hasło'}
              placeholder={'******'}
              type={'password'}
              control={form.control}
              disabled={isPending}
            />
          </div>

          <FormError message={error || ''} />

          <FormSuccess message={success || ''} />

          <Button type={'submit'} className={'w-full'} disabled={isPending}>
            Zarejestruj się
          </Button>
        </form>
      </Form>
    </AuthCardWrapper>
  )
}
