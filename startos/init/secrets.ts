import { store } from '../fileModels/store.json'
import { sdk } from '../sdk'
import { newSecret } from '../utils'

// Generated on any init where they are missing, and never rotated: a new PASSJWT
// would sign everyone out, and the setup token is only used before the first account.
export const secrets = sdk.setupOnInit(async (effects) => {
  const stored = await store.read().once()
  await store.merge(effects, {
    passjwt: stored?.passjwt || newSecret(),
    sessionSecret: stored?.sessionSecret || newSecret(),
    setupToken: stored?.setupToken || newSecret().slice(0, 32),
  })
})
