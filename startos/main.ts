import { store } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import { apiKeyEnv, uiPort } from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  console.info(i18n('Starting DVinyl!'))

  const stored = await store.read().const(effects)
  if (!stored?.passjwt || !stored.sessionSecret || !stored.setupToken) {
    throw new Error('DVinyl secrets are missing from store.json')
  }

  const env: Record<string, string> = {
    PASSJWT: stored.passjwt,
    SESSION_SECRET: stored.sessionSecret,
    SETUP_TOKEN: stored.setupToken,
    // StartOS serves the UI over HTTPS: Secure cookies, and trust its proxy.
    PROD: 'true',
    VINYL_PORT: String(uiPort),
  }
  for (const [key, name] of Object.entries(apiKeyEnv)) {
    const value = stored.apiKeys[key as keyof typeof apiKeyEnv]
    // An unset variable, never an empty one: DVinyl counts any value as a key.
    if (typeof value === 'string' && value) env[name] = value
  }

  return sdk.Daemons.of(effects).addDaemon('primary', {
    subcontainer: sdk.SubContainer.of(
      effects,
      { imageId: 'dvinyl' },
      sdk.Mounts.of()
        .mountVolume({
          volume: sdk.volumes.main,
          subpath: 'data',
          mountpoint: '/app/data',
          readonly: false,
        })
        .mountVolume({
          volume: sdk.volumes.main,
          subpath: 'uploads',
          mountpoint: '/app/public/uploads',
          readonly: false,
        }),
      'dvinyl-sub',
    ),
    exec: { command: sdk.useEntrypoint(), env },
    ready: {
      display: i18n('Web Interface'),
      gracePeriod: 60_000,
      fn: () =>
        sdk.healthCheck.checkWebUrl(
          effects,
          `http://127.0.0.1:${uiPort}/login`,
          {
            successMessage: i18n('The web interface is ready'),
            errorMessage: i18n('The web interface is not ready'),
          },
        ),
    },
    requires: [],
  })
})
