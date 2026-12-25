export const DEFAULT_LANG = 'en_US'

const dict = {
  // main.ts
  'Starting DVinyl!': 0,
  'Web Interface': 1,
  'The web interface is ready': 2,
  'The web interface is not ready': 3,

  // interfaces.ts
  'Web UI': 4,
  'Your DVinyl collections, in the browser or as a phone app': 5,

  // init/taskSetupToken.ts
  'Copy the setup token you need to create your DVinyl account': 6,

  // actions/showSetupToken.ts
  'Show Setup Token': 7,
  "DVinyl's setup page asks for this token before it creates the first account. Once an account exists, the token is no longer used.": 8,
  'Setup Token': 9,
  'Open the DVinyl web UI and paste this token on the setup page, together with the username, email and password you want.': 10,

  // actions/apiKeys.ts
  'Discogs Token': 11,
  'Music. On discogs.com, open Settings > Developers and click Generate new token: https://www.discogs.com/settings/developers': 12,
  'Hardcover API Key': 13,
  'Books. Optional: Open Library works without a key. On hardcover.app, create a key with the E-reader/Sync client preset: https://hardcover.app/account/api': 14,
  'TMDB API Key': 15,
  'Movies. Copy the API Key or the API Read Access Token from https://www.themoviedb.org/settings/api': 16,
  'Twitch Client ID': 17,
  'Video games (IGDB). Register an application at https://dev.twitch.tv/console/apps with the OAuth Redirect URL https://localhost and the category Application Integration, then copy its Client ID.': 18,
  'Twitch Client Secret': 19,
  'From the same Twitch application, click New Secret and copy it.': 20,
  'ScreenScraper Username': 21,
  'Retro, arcade and MS-DOS games work without an account. Your own free account on https://www.screenscraper.fr raises the daily lookup quota and is needed for the original artwork on 3D game boxes.': 22,
  'ScreenScraper Password': 23,
  'The password of that screenscraper.fr account.': 24,
  'Rebrickable API Key': 25,
  'LEGO. With a free Rebrickable account, copy your API key from https://rebrickable.com/api/': 26,
  'BoardGameGeek Token': 27,
  'Board games. BoardGameGeek approves each application token by hand, which can take up to a week: https://boardgamegeek.com/using_the_xml_api': 28,
  'Metadata API Keys': 29,
  'Free keys for the services DVinyl looks up covers and details in. Each media type stays disabled until one of its services has a key. Saving restarts DVinyl.': 30,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
