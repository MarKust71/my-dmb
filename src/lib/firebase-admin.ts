import { cert, getApps, initializeApp } from 'firebase-admin/app'
import { getStorage } from 'firebase-admin/storage'

export const STORAGE_BUCKET = 'my-dmb.appspot.com'

/**
 * Dostęp do Storage z uprawnieniami konta serwisowego. Tylko po stronie serwera
 * i zawsze po requireAdmin().
 * FIREBASE_SERVICE_ACCOUNT_BASE64 to plik klucza (JSON) zakodowany w base64.
 */
export const getBucket = () => {
  const encoded = process.env.FIREBASE_SERVICE_ACCOUNT_BASE64

  if (!encoded) throw new Error('Brak FIREBASE_SERVICE_ACCOUNT_BASE64')

  if (getApps().length === 0) {
    const key = JSON.parse(Buffer.from(encoded, 'base64').toString('utf8'))

    initializeApp({ credential: cert(key), storageBucket: STORAGE_BUCKET })
  }

  return getStorage().bucket(STORAGE_BUCKET)
}
