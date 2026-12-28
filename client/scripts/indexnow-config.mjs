/**
 * Single source of truth for IndexNow ownership and endpoint settings.
 *
 * The IndexNow key is a public verification token (served at the site root),
 * not a secret credential. Keep it in sync with public/{INDEXNOW_KEY}.txt.
 */
export const INDEXNOW_KEY = '8f295e5e819c47748d19f40a85b18b21'

export const INDEXNOW_HOST = 'www.allbanglanewspapers.news'
export const INDEXNOW_ORIGIN = `https://${INDEXNOW_HOST}`
export const INDEXNOW_KEY_FILENAME = `${INDEXNOW_KEY}.txt`
export const INDEXNOW_KEY_LOCATION = `${INDEXNOW_ORIGIN}/${INDEXNOW_KEY_FILENAME}`
export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow'
export const INDEXNOW_MAX_URLS_PER_REQUEST = 10000

export const INDEXNOW_MANIFEST_FILENAME = 'indexnow-manifest.json'

// Defense-in-depth prefixes: never submitted even if a route table regresses.
export const PRIVATE_ROUTE_PREFIXES = [
  '/admin',
  '/dashboard',
  '/api',
  '/private',
  '/internal',
  '/login',
  '/logout',
  '/account',
]
