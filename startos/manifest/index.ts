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
          'ghcr.io/kyonew/dvinyl:4.1.0@sha256:36fa52899534eadb32eec61cf44d60768b560f18997c9d92f33de6f454455b6a',
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
