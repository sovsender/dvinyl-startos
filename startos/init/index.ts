import { sdk } from '../sdk'
import { dependencies } from '../dependencies'
import { setInterfaces } from '../interfaces'
import { versionGraph } from '../versions'
import { actions } from '../actions'
import { restoreInit } from '../backups'
import { secrets } from './secrets'
import { taskSetupToken } from './taskSetupToken'

export const init = sdk.setupInit(
  restoreInit,
  versionGraph,
  secrets,
  setInterfaces,
  actions,
  dependencies,
  taskSetupToken,
)

export const uninit = sdk.setupUninit(versionGraph)
