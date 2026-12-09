import { sdk } from '../sdk'
import { apiKeys } from './apiKeys'
import { showSetupToken } from './showSetupToken'

export const actions = sdk.Actions.of()
  .addAction(showSetupToken)
  .addAction(apiKeys)
