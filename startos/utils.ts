import { utils } from '@start9labs/start-sdk'
import type { ApiKeys } from './fileModels/store.json'

export const uiPort = 3099
export const uiHostId = 'main'
export const uiInterfaceId = 'ui'

export const newSecret = () =>
  utils.getDefaultString({ charset: 'a-f,0-9', len: 64 })

// The environment variable DVinyl reads for each key in the store.
export const apiKeyEnv: Record<keyof ApiKeys, string> = {
  discogsToken: 'DISCOGS_TOKEN',
  hardcoverApiKey: 'HARDCOVER_API_KEY',
  tmdbApiKey: 'TMDB_API_KEY',
  twitchClientId: 'TWITCH_CLIENT_ID',
  twitchClientSecret: 'TWITCH_CLIENT_SECRET',
  screenscraperUser: 'SCREENSCRAPER_USER',
  screenscraperPassword: 'SCREENSCRAPER_PASSWORD',
  rebrickableApiKey: 'REBRICKABLE_API_KEY',
  bggApiKey: 'BGG_API_KEY',
}
