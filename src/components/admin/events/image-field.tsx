'use client'

import Image from 'next/image'
import { ChangeEvent, useRef, useState } from 'react'

import { createImageUpload, listImages } from '@/actions/media/images'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { checkImage, IMAGE_TYPES } from '@/lib/media'

type ImageFieldProps = {
  onSelect: (url: string) => void
}

type StoredImage = { name: string; url: string }

/** Przyciski obok pola z adresem grafiki: wgranie pliku albo wybór z listy. */
export const ImageField = ({ onSelect }: ImageFieldProps) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [images, setImages] = useState<StoredImage[] | null>(null)
  const [open, setOpen] = useState(false)

  const upload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    // Pozwala wybrać ten sam plik jeszcze raz po błędzie
    event.target.value = ''

    if (!file) return

    const invalid = checkImage(file.type, file.size)

    if (invalid) {
      setError(invalid)

      return
    }

    setError('')
    setBusy(true)

    try {
      const target = await createImageUpload(file.name, file.type, file.size)

      if ('error' in target) {
        setError(target.error!)

        return
      }

      const response = await fetch(target.uploadUrl, {
        method: 'PUT',
        headers: target.headers,
        body: file,
      })

      if (!response.ok) throw new Error(`HTTP ${response.status}`)

      onSelect(target.url)
    } catch (uploadError) {
      console.error(uploadError)
      setError('Nie udało się wgrać pliku')
    } finally {
      setBusy(false)
    }
  }

  const browse = async () => {
    setOpen(true)
    setError('')
    setImages(null)

    const result = await listImages()

    if ('error' in result) {
      setError(result.error!)
      setOpen(false)

      return
    }

    setImages(result.images)
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        <input
          ref={inputRef}
          type="file"
          accept={Object.keys(IMAGE_TYPES).join(',')}
          onChange={upload}
          className="hidden"
        />

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={busy}
          onClick={() => inputRef.current?.click()}
        >
          {busy ? 'Wgrywanie…' : 'Wgraj grafikę'}
        </Button>

        <Button type="button" variant="outline" size="sm" onClick={browse}>
          Wybierz z wgranych
        </Button>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="theme-dmb max-h-[80dvh] max-w-2xl overflow-y-auto text-foreground">
          <DialogHeader>
            <DialogTitle>Wgrane grafiki</DialogTitle>
          </DialogHeader>

          {!images && <p className="text-sm">Wczytywanie…</p>}

          {images?.length === 0 && <p className="text-sm">Brak grafik.</p>}

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {images?.map((image) => (
              <button
                key={image.name}
                type="button"
                className="flex flex-col gap-1 rounded-md border border-border p-2 text-left hover:border-primary"
                onClick={() => {
                  onSelect(image.url)
                  setOpen(false)
                }}
              >
                <span className="relative block h-28 w-full">
                  <Image
                    src={image.url}
                    alt=""
                    fill
                    sizes="200px"
                    className="object-contain"
                  />
                </span>

                <span className="truncate text-xs">{image.name}</span>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
