'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { saveEvent } from '@/actions/events/save-event'
import { ImageField } from '@/components/admin/events/image-field'
import { ImagePreview } from '@/components/admin/events/image-preview'
import { FormError } from '@/components/auth/form-error'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { EVENT_TYPES, EventFormValues, EventSchema } from '@/schemas/event'

type EventFormProps = {
  heading: string
  defaultValues: EventFormValues
  id?: string
  published?: boolean
}

type TextFieldName = Exclude<keyof EventFormValues, 'type'>

const FIELDS: {
  name: TextFieldName
  label: string
  type?: string
  placeholder?: string
}[] = [
  { name: 'title', label: 'Tytuł' },
  { name: 'dateStart', label: 'Data rozpoczęcia', type: 'date' },
  {
    name: 'dateEnd',
    label: 'Data zakończenia (tylko wydarzenia wielodniowe)',
    type: 'date',
  },
  { name: 'timeStart', label: 'Godzina rozpoczęcia', placeholder: '14:00' },
  { name: 'timeEnd', label: 'Godzina zakończenia', placeholder: '19:00' },
  { name: 'location', label: 'Miejsce' },
  { name: 'image', label: 'Adres grafiki', placeholder: 'https://…' },
  { name: 'href', label: 'Link do strony wydarzenia (opcjonalnie)' },
  { name: 'agendaHref', label: 'Link do agendy (opcjonalnie)' },
]

export const EventForm = ({
  heading,
  defaultValues,
  id,
  published,
}: EventFormProps) => {
  const router = useRouter()
  const [error, setError] = useState('')
  const [isPending, startTransition] = useTransition()

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<EventFormValues>({
    resolver: zodResolver(EventSchema),
    defaultValues,
  })

  const save = (publish: boolean) =>
    handleSubmit((values) => {
      setError('')

      startTransition(async () => {
        const result = await saveEvent(values, publish, id)

        if (result.error) {
          setError(result.error)

          return
        }

        router.push('/admin/events')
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
          <Label htmlFor="type">Typ</Label>

          <select
            id="type"
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            {...register('type')}
          >
            {Object.entries(EVENT_TYPES).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        {FIELDS.map(({ name, label, type, placeholder }) => (
          <div key={name} className="flex flex-col gap-2">
            <Label htmlFor={name}>{label}</Label>

            <Input
              id={name}
              type={type ?? 'text'}
              placeholder={placeholder}
              className="[color-scheme:dark]"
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
            <Link href="/admin/events">Anuluj</Link>
          </Button>
        </div>
      </form>
    </div>
  )
}
