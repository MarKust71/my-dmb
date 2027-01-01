// Jednorazowo: pozwala przeglądarce wysyłać pliki pod podpisane adresy Storage.
// Uruchomienie: node --env-file=.env.local scripts/setup-storage-cors.mjs
import { cert, initializeApp } from 'firebase-admin/app'
import { getStorage } from 'firebase-admin/storage'

const ORIGINS = [
  'https://mydmb.pl',
  'https://www.mydmb.pl',
  'http://localhost:3000',
]

const key = JSON.parse(
  Buffer.from(process.env.FIREBASE_SERVICE_ACCOUNT_BASE64 ?? '', 'base64')
)

initializeApp({ credential: cert(key) })

const bucket = getStorage().bucket('my-dmb.appspot.com')
const [metadata] = await bucket.getMetadata()

// Zachowuje istniejące wpisy, podmienia tylko własny (rozpoznawany po PUT)
const others = (metadata.cors ?? []).filter(
  (rule) => !rule.method?.includes('PUT')
)

await bucket.setCorsConfiguration([
  ...others,
  {
    origin: ORIGINS,
    method: ['PUT'],
    responseHeader: [
      'Content-Type',
      'x-goog-meta-firebasestoragedownloadtokens',
      'x-goog-content-length-range',
    ],
    maxAgeSeconds: 3600,
  },
])

console.log((await bucket.getMetadata())[0].cors)
