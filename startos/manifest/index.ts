import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'dvinyl',
  title: 'DVinyl',
  license: 'MIT',
  packageRepo: 'https://github.com/sovsender/dvinyl-startos',
  upstreamRepo: 'https://github.com/Kyonew/DVinyl',
  marketingUrl: 'https://kyonew.me/dvinyl',
  donationUrl: null,
  description: { short, long },
  volumes: ['startos', 'main'],
  images: {
    dvinyl: {
      source: {
        dockerTag:
          'ghcr.io/kyonew/dvinyl:4.0.1@sha256:759c852c8fba6a46048492f6a12755a2392decac2caf2ec43594c0b337abc638',
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
