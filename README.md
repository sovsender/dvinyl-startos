<p align="center">
  <img src="icon.png" alt="DVinyl Logo" width="21%">
</p>

# DVinyl on StartOS

> Everything not listed in this document should behave the same as upstream
> DVinyl. If a feature, setting, or behavior is not mentioned here,
> the upstream documentation is accurate and fully applicable — see the
> Documentation section of `instructions.md` for links.

[DVinyl](https://github.com/Kyonew/DVinyl) is a self-hosted manager for physical collections: records, books, films, games, LEGO, board games, trading cards and types you define yourself. It keeps everything in one SQLite file and looks up covers and details in public metadata services.

---

## Table of Contents

- [Image and Container Runtime](#image-and-container-runtime)
- [Volume and Data Layout](#volume-and-data-layout)
- [File Models](#file-models)
- [Dependencies](#dependencies)
- [Network Access and Interfaces](#network-access-and-interfaces)
- [Installation and First-Run Flow](#installation-and-first-run-flow)
- [Actions](#actions)
- [Tasks](#tasks)
- [Health Checks](#health-checks)
- [Backups and Restore](#backups-and-restore)
- [Limitations and Differences](#limitations-and-differences)
- [Quick Reference for AI Consumers](#quick-reference-for-ai-consumers)

---

## Image and Container Runtime

The package runs upstream's published image unmodified, pinned by tag and digest, with its own entrypoint.

| Property      | Value                                   |
| ------------- | --------------------------------------- |
| Image         | `ghcr.io/kyonew/dvinyl`, upstream, unmodified |
| Architectures | x86_64, aarch64                         |
| Entrypoint    | Upstream default (`node --import tsx app.ts`) |
| Subcontainer  | `dvinyl-sub`, running the one daemon `primary` |

The official image carries DVinyl's own ScreenScraper developer credentials, so ScreenScraper lookups work with no key of the user's. The prints of the 3D game boxes are the exception: DVinyl fetches them in the background only with the user's ScreenScraper member account, and otherwise builds each box from the game's cover.

## Volume and Data Layout

Two volumes: one for the package's own state, one for DVinyl's data.

| Volume    | Subpath   | Mount point            | Contents |
| --------- | --------- | ---------------------- | -------- |
| `startos` | —         | not mounted            | `store.json`: generated secrets and the metadata API keys |
| `main`    | `data`    | `/app/data`            | `dvinyl.sqlite` (with its WAL), and `backups/`, the default folder of DVinyl's own scheduled backups |
| `main`    | `uploads` | `/app/public/uploads`  | uploaded and copied item images, avatars |

The database is embedded SQLite; there is no database server. No-code plugins created in DVinyl's plugin editor are stored in the database and written back to `/app/plugins` on every start, so they need no volume. Code plugins dropped into `/app/plugins` by hand are not supported (see [Limitations](#limitations-and-differences)).

## File Models

The package writes no DVinyl configuration file. DVinyl reads its settings only from environment variables, which the package builds on every start from `store.json`.

`store.json` (JSON, `startos` volume) holds:

- `passjwt`, `sessionSecret`: generated at the first init that finds them missing, and never rotated. They become `PASSJWT` and `SESSION_SECRET`.
- `setupToken`: generated the same way; it becomes `SETUP_TOKEN`.
- `apiKeys`: written only by **Metadata API Keys**. Each set key becomes its environment variable (`DISCOGS_TOKEN`, `HARDCOVER_API_KEY`, `TMDB_API_KEY`, `TWITCH_CLIENT_ID`, `TWITCH_CLIENT_SECRET`, `SCREENSCRAPER_USER`, `SCREENSCRAPER_PASSWORD`, `REBRICKABLE_API_KEY`, `BGG_API_KEY`). An unset key is left out of the environment entirely, because DVinyl treats any value, even a placeholder, as a key.

The package also sets `PROD=true` and `VINYL_PORT=3099` on every start. A hand edit to `store.json` takes effect on the next start; changing it restarts the service. Settings DVinyl keeps in its own database (the Instance admin page, AI assist, backups schedule) belong to DVinyl and are not touched by the package.

## Dependencies

None.

## Network Access and Interfaces

One web interface serves the whole application, including its installable phone app and the camera barcode scanner.

| Interface | Id   | Type | Port | Protocol |
| --------- | ---- | ---- | ---- | -------- |
| Web UI    | `ui` | ui   | 3099 | HTTP     |

DVinyl listens on all addresses, IPv4 and IPv6. It runs with `PROD=true`: its session and sign-in cookies are marked Secure and it trusts the StartOS proxy's forwarded headers. Signing in therefore needs an HTTPS address. StartOS opens no plain `http://` LAN address by default; if one is enabled for this interface, browsers discard DVinyl's Secure cookies there and sign-in does not stick.

DVinyl makes outbound requests to the metadata services that have keys (and to the keyless ones: Open Library, iTunes covers, ScreenScraper, the trading-card databases), and to GitHub once a day if an admin turns on its update check, which is off by default.

## Installation and First-Run Flow

DVinyl's setup page makes whoever submits it first the administrator, and restoring a DVinyl backup there does the same. The package closes that window with upstream's own guard: it generates `SETUP_TOKEN` at install, and the setup page and the restore form both refuse to proceed without it.

On install, a critical task holds the service stopped until the user runs **Show Setup Token**. The user then starts DVinyl, opens the Web UI (which redirects to `/setup`), and enters the token with the username, email and password they want. That account is the instance administrator and owns a first collection. Once any account exists, `/setup` redirects to `/login` and the token is no longer used.

## Actions

Two actions, both user-facing.

**Show Setup Token** — returns the setup token, masked and copyable. Run it after install, or any time before the first account exists. It changes nothing and is safe to repeat. After the first account exists it still returns the token, which no longer opens anything.

**Metadata API Keys** — sets the free keys DVinyl uses to look up covers and details. Run it when the user wants a media type whose service needs a key (each type stays disabled in DVinyl's admin panel until one of its services is configured). Saving writes `store.json`, which restarts DVinyl (a few seconds of downtime). Clearing a field removes that key. Safe to repeat. No output.

## Tasks

**Show Setup Token**, severity `critical`. Raised once, on a fresh install only; never on update or restore, which bring their own accounts. It blocks the service from starting until the user runs **Show Setup Token**, which clears it for good.

## Health Checks

**Web Interface** (daemon `primary`) requests `/login` on port 3099, with a 60-second grace period. DVinyl normally answers within a few seconds of starting. A failure after the grace period means the Node process has exited or not opened the port: read the service logs. DVinyl stops at startup with a `[DATA]` or secret-related message when its data folder or `PASSJWT`/`SESSION_SECRET` is unusable.

## Backups and Restore

Both volumes are copied wholesale (`ofVolumes`). The SQLite database is copied as files while the service is stopped, which is safe for SQLite. Nothing is excluded: DVinyl's own scheduled backups, which default to `main/data/backups`, are included too. A restored instance needs nothing further: the secrets, setup token, API keys, accounts and images all come back.

## Limitations and Differences

1. There is no password reset outside the application: DVinyl has no reset flow and no CLI for it, and the package has no reset action. Keep the administrator password safe, or create a second administrator.
2. Push notifications are not configured: the package sets neither `PUBLIC_URL` nor `PUSH_CONTACT`.
3. Sign-in works only over HTTPS addresses (see [Network Access and Interfaces](#network-access-and-interfaces)).
4. Code plugins (a folder dropped into `/app/plugins`) cannot be added, because that path is part of the image. No-code plugins from the in-app editor work.
5. OIDC single sign-on, `BASE_URL`, `TMDB_MAX_CAST` and `BACKUP_DIR` are not exposed; films import DVinyl's default of 10 cast members, and scheduled backups go to the default folder or one chosen inside the container on DVinyl's Instance page.
6. Upgrading a DVinyl 3.x (MongoDB) install is not supported by the package; move the data with DVinyl's own export and import.

---

## Quick Reference for AI Consumers

```yaml
package_id: dvinyl
image: ghcr.io/kyonew/dvinyl
architectures: [x86_64, aarch64]
subcontainers: [dvinyl-sub]
volumes:
  startos: not mounted (store.json)
  main/data: /app/data
  main/uploads: /app/public/uploads
file_models:
  - store.json
startos_managed_env_vars:
  - PASSJWT
  - SESSION_SECRET
  - SETUP_TOKEN
  - PROD
  - VINYL_PORT
  - DISCOGS_TOKEN
  - HARDCOVER_API_KEY
  - TMDB_API_KEY
  - TWITCH_CLIENT_ID
  - TWITCH_CLIENT_SECRET
  - SCREENSCRAPER_USER
  - SCREENSCRAPER_PASSWORD
  - REBRICKABLE_API_KEY
  - BGG_API_KEY
dependencies: none
interfaces:
  ui: { type: ui, port: 3099 }
actions:
  - show-setup-token
  - api-keys
tasks:
  - { action: show-setup-token, severity: critical }
health_checks:
  - primary
```
