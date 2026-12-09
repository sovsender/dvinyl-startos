import { showSetupToken } from '../actions/showSetupToken'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

// Only a fresh install has no DVinyl account; a restore or update brings its own.
export const taskSetupToken = sdk.setupOnInit(async (effects, kind) => {
  if (kind !== 'install') return
  await sdk.action.createOwnTask(effects, showSetupToken, 'critical', {
    reason: i18n('Copy the setup token you need to create your DVinyl account'),
  })
})
