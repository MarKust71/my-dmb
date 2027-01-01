'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { saveRecurringEvent } from '@/actions/events/save-recurring-event'
import { ImageField } from '@/components/admin/events/image-field'
import { ImagePreview } from '@/components/admin/events/image-preview'
import { FormError } from '@/components/auth/form-error'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { WEEKLY_LABELS } from '@/helpers/next-weekday'
import { RecurringEventFormValues, RecurringEventSchema } from '@/schemas/event'

type RecurringEventFormProps = {
  heading: string
  defaultValues: RecurringEventFormValues
  id?: string
  published?: boolean
}

const FIELDS: {
  name: Exclude<keyof RecurringEventFormValues, 'weekday'>
  label: string
  placeholder?: string
}[] = [
  { name: 'title', label: 'Tytuł' },
  { name: 'timeStart', label: 'Godzina rozpoczęcia', placeholder: '20:00' },
  { name: 'timeEnd', label: 'Godzina zakończenia', placeholder: '21:00' },
  { name: 'location', label: 'Miejsce', placeholder: 'zoom.us/j/…' },
  { name: 'href', label: 'Link do spotkania', placeholder: 'https://…' },
  { name: 'image', label: 'Adres grafiki', placeholder: 'https://…' },
]

export const RecurringEventForm = ({
  heading,
  defaultValues,
  id,
  published,
}: RecurringEventFormProps) => {
  const router = useRouter()
  const [error, setError] = useState('')
  const [isPending, startTransition] = useTransition()

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<RecurringEventFormValues>({
    resolver: zodResolver(RecurringEventSchema),
    defaultValues,
  })

  const save = (publish: boolean) =>
    handleSubmit((values) => {
      setError('')

      startTransition(async () => {
        const result = await saveRecurringEvent(values, publish, id)

        if (result.error) {
          setError(result.error)

          return
        }

        router.push('/admin/events/recurring')
      })
    })

  return (
    <div className="mx-auto w-full max-w-xl md:pb-8">
      <h1 className="mb-6 text-2xl font-semibold">{heading}</h1>

      <form
        onSubmit={(event) => event.preventDefault()}
        className="flex flex-col gap-4"
        noValidate
      >
        <div className="flex flex-col gap-2">
          <Label htmlFor="weekday">Dzień tygodnia</Label>

          <select
            id="weekday"
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            {...register('weekday')}
          >
            {[1, 2, 3, 4, 5, 6, 0].map((day) => (
              <option key={day} value={day}>
                {WEEKLY_LABELS[day]}
              </option>
            ))}
          </select>
        </div>

        {FIELDS.map(({ name, label, placeholder }) => (
          <div key={name} className="flex flex-col gap-2">
            <Label htmlFor={name}>{label}</Label>

            <Input
              id={name}
              placeholder={placeholder}
              aria-invalid={!!errors[name]}
              {...register(name)}
            />

            {name === 'image' && (
              <>
                <ImagePreview url={watch('image')} />

                <ImageField
                  onSelect={(url) =>
                    setValue('image', url, { shouldValidate: true })
                  }
                />
              </>
            )}

            {errors[name] && (
              <p className="text-sm text-destructive">
                {errors[name]?.message}
              </p>
            )}
          </div>
        ))}

        <FormError message={error} />

        <div className="flex flex-wrap gap-2">
          <Button type="button" onClick={save(true)} disabled={isPending}>
            {published ? 'Zapisz zmiany' : 'Opublikuj'}
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={save(false)}
            disabled={isPending}
          >
            {published ? 'Cofnij publikację' : 'Zapisz szkic'}
          </Button>

          <Button variant="ghost" asChild>
            <Link href="/admin/events/recurring">Anuluj</Link>
          </Button>
        </div>
      </form>
    </div>
  )
}
