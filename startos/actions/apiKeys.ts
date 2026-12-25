import { store } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const { InputSpec, Value } = sdk

const key = (name: string, description: string, masked = true) =>
  Value.text({
    name,
    description,
    required: false,
    default: null,
    masked,
  })

export const inputSpec = InputSpec.of({
  discogsToken: key(
    i18n('Discogs Token'),
    i18n(
      'Music. On discogs.com, open Settings > Developers and click Generate new token: https://www.discogs.com/settings/developers',
    ),
  ),
  hardcoverApiKey: key(
    i18n('Hardcover API Key'),
    i18n(
      'Books. Optional: Open Library works without a key. On hardcover.app, create a key with the E-reader/Sync client preset: https://hardcover.app/account/api',
    ),
  ),
  tmdbApiKey: key(
    i18n('TMDB API Key'),
    i18n(
      'Movies. Copy the API Key or the API Read Access Token from https://www.themoviedb.org/settings/api',
    ),
  ),
  twitchClientId: key(
    i18n('Twitch Client ID'),
    i18n(
      'Video games (IGDB). Register an application at https://dev.twitch.tv/console/apps with the OAuth Redirect URL https://localhost and the category Application Integration, then copy its Client ID.',
    ),
    false,
  ),
  twitchClientSecret: key(
    i18n('Twitch Client Secret'),
    i18n('From the same Twitch application, click New Secret and copy it.'),
  ),
  screenscraperUser: key(
    i18n('ScreenScraper Username'),
    i18n(
      'Retro, arcade and MS-DOS games work without an account. Your own free account on https://www.screenscraper.fr raises the daily lookup quota and is needed for the original artwork on 3D game boxes.',
    ),
    false,
  ),
  screenscraperPassword: key(
    i18n('ScreenScraper Password'),
    i18n('The password of that screenscraper.fr account.'),
  ),
  rebrickableApiKey: key(
    i18n('Rebrickable API Key'),
    i18n(
      'LEGO. With a free Rebrickable account, copy your API key from https://rebrickable.com/api/',
    ),
  ),
  bggApiKey: key(
    i18n('BoardGameGeek Token'),
    i18n(
      'Board games. BoardGameGeek approves each application token by hand, which can take up to a week: https://boardgamegeek.com/using_the_xml_api',
    ),
  ),
})

export const apiKeys = sdk.Action.withInput(
  'api-keys',
  async () => ({
    name: i18n('Metadata API Keys'),
    description: i18n(
      'Free keys for the services DVinyl looks up covers and details in. Each media type stays disabled until one of its services has a key. Saving restarts DVinyl.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),
  inputSpec,
  async () => {
    const k = (await store.read((s) => s.apiKeys).once()) ?? {}
    return {
      discogsToken: k.discogsToken ?? null,
      hardcoverApiKey: k.hardcoverApiKey ?? null,
      tmdbApiKey: k.tmdbApiKey ?? null,
      twitchClientId: k.twitchClientId ?? null,
      twitchClientSecret: k.twitchClientSecret ?? null,
      screenscraperUser: k.screenscraperUser ?? null,
      screenscraperPassword: k.screenscraperPassword ?? null,
      rebrickableApiKey: k.rebrickableApiKey ?? null,
      bggApiKey: k.bggApiKey ?? null,
    }
  },
  async ({ effects, input }) => {
    // A cleared field is stored as undefined, which merge removes.
    const apiKeys = Object.fromEntries(
      Object.entries(input).map(([name, value]) => [
        name,
        value?.trim() || undefined,
      ]),
    )
    await store.merge(effects, { apiKeys })
  },
)
