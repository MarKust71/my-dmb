'use server'

import { randomUUID } from 'node:crypto'

import { requireAdmin } from '@/lib/admin'
import { getBucket, STORAGE_BUCKET } from '@/lib/firebase-admin'
import {
  checkImage,
  IMAGE_FOLDER,
  IMAGE_TYPES,
  MAX_IMAGE_BYTES,
} from '@/lib/media'

const TOKEN_HEADER = 'x-goog-meta-firebasestoragedownloadtokens'

// Ten sam format adresu, który pokazuje konsola Firebase
const downloadUrl = (path: string, token: string) =>
  `https://firebasestorage.googleapis.com/v0/b/${STORAGE_BUCKET}/o/${encodeURIComponent(path)}?alt=media` +
  // Pliki bez tokenu pobiera się wprost (reguły pozwalają na to w media/)
  (token ? `&token=${token}` : '')

const slugify = (fileName: string) =>
  fileName
    .replace(/\.[^.]*$/, '')
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60) || 'grafika'

/** Krótkotrwały adres, pod który przeglądarka wysyła plik prosto do Storage. */
export const createImageUpload = async (
  fileName: string,
  contentType: string,
  size: number
) => {
  await requireAdmin()

  const invalid = checkImage(contentType, size)

  if (invalid) return { error: invalid }

  // Losowy fragment chroni przed nadpisaniem istniejącego pliku
  const path = `${IMAGE_FOLDER}event/${slugify(fileName)}-${randomUUID().slice(0, 8)}.${IMAGE_TYPES[contentType]}`
  const token = randomUUID()
  const extensionHeaders = {
    [TOKEN_HEADER]: token,
    // Storage sam odrzuci większy plik
    'x-goog-content-length-range': `0,${MAX_IMAGE_BYTES}`,
  }

  try {
    const [uploadUrl] = await getBucket()
      .file(path)
      .getSignedUrl({
        version: 'v4',
        action: 'write',
        expires: Date.now() + 5 * 60 * 1000,
        contentType,
        extensionHeaders,
      })

    return {
      uploadUrl,
      headers: { 'Content-Type': contentType, ...extensionHeaders },
      url: downloadUrl(path, token),
    }
  } catch (error) {
    console.error('Nie udało się przygotować uploadu', error)

    return { error: 'Upload jest niedostępny. Sprawdź konfigurację Firebase.' }
  }
}

/** Wgrane grafiki, od najnowszej. */
export const listImages = async () => {
  await requireAdmin()

  try {
    const [files] = await getBucket().getFiles({ prefix: IMAGE_FOLDER })

    const images = files
      .filter((file) => String(file.metadata.contentType) in IMAGE_TYPES)
      .sort((a, b) =>
        String(b.metadata.timeCreated).localeCompare(
          String(a.metadata.timeCreated)
        )
      )
      .map((file) => {
        // Pole bywa listą tokenów po przecinku; wystarczy pierwszy
        const token = String(
          file.metadata.metadata?.firebaseStorageDownloadTokens ?? ''
        ).split(',')[0]

        return {
          name: file.name.slice(IMAGE_FOLDER.length),
          url: downloadUrl(file.name, token),
        }
      })

    return { images }
  } catch (error) {
    console.error('Nie udało się pobrać listy grafik', error)

    return { error: 'Nie udało się pobrać grafik z Firebase.' }
  }
}
