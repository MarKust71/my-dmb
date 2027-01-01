// Wspólne zasady dla grafik wydarzeń (używane w przeglądarce i na serwerze)
export const IMAGE_FOLDER = 'media/image/'

export const IMAGE_TYPES: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
}

export const MAX_IMAGE_BYTES = 8 * 1024 * 1024

export const checkImage = (type: string, size: number): string | null => {
  if (!(type in IMAGE_TYPES)) return 'Dozwolone formaty: JPG, PNG, WebP'

  if (size <= 0 || size > MAX_IMAGE_BYTES) return 'Maksymalny rozmiar to 8 MB'

  return null
}
