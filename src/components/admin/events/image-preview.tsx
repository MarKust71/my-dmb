'use client'

import Image from 'next/image'
import { useState } from 'react'

import { image } from '@/schemas/event'

type ImagePreviewProps = {
  url: string
}

const Thumbnail = ({ url }: ImagePreviewProps) => {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <p className="text-sm text-destructive">Nie udało się wczytać grafiki</p>
    )
  }

  return (
    <div className="relative h-40 w-full max-w-xs overflow-hidden rounded-md border border-border">
      <Image
        src={url}
        alt="Podgląd grafiki"
        fill
        sizes="320px"
        className="object-contain"
        onError={() => setFailed(true)}
      />
    </div>
  )
}

/** Miniatura grafiki spod adresu wpisanego w formularzu. */
export const ImagePreview = ({ url }: ImagePreviewProps) => {
  const parsed = image.safeParse(url)

  // next/image wywraca stronę dla hosta spoza konfiguracji, więc tylko dozwolone
  if (!parsed.success || !parsed.data) return null

  // key: nowy adres zaczyna od nowa, także po wcześniejszym błędzie
  return <Thumbnail key={parsed.data} url={parsed.data} />
}
