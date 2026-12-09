import { store } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

export const showSetupToken = sdk.Action.withoutInput(
  'show-setup-token',
  async () => ({
    name: i18n('Show Setup Token'),
    description: i18n(
      "DVinyl's setup page asks for this token before it creates the first account. Once an account exists, the token is no longer used.",
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),
  async () => {
    const token = await store.read((s) => s.setupToken).once()
    if (!token) throw new Error('The setup token has not been generated yet')
    return {
      version: '1',
      title: i18n('Setup Token'),
      message: i18n(
        'Open the DVinyl web UI and paste this token on the setup page, together with the username, email and password you want.',
      ),
      result: {
        type: 'single',
        value: token,
        masked: true,
        copyable: true,
        qr: false,
        launchable: false,
      },
    }
  },
)
