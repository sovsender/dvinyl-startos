# DVinyl

## Documentation

- [API keys](https://github.com/Kyonew/DVinyl/blob/main/docs/api-keys.md) — where to get each metadata key, and what each service provides.
- [AI Assist](https://github.com/Kyonew/DVinyl/blob/main/docs/ai.md) — bring-your-own-key AI import and plugin drafting.
- [Public share links](https://github.com/Kyonew/DVinyl/blob/main/docs/sharing.md) — read-only links to a collection.

## Getting set up

1. Run **Show Setup Token** and copy the token.
2. Start DVinyl and open the **Web UI**. Use an `https://` address: DVinyl only keeps you signed in over HTTPS.
3. On the setup page, paste the token and choose your username, email and password. This account is the administrator.
4. To look things up in Discogs, TMDB, IGDB, Rebrickable, Hardcover or BoardGameGeek, get a free key from each service you want and enter it in **Metadata API Keys**. Saving restarts DVinyl.

Without any keys you can already add books (from Open Library), retro and arcade games (from ScreenScraper), and trading cards, and add anything by hand. The 3D game boxes show the original printed artwork only if you enter your free ScreenScraper account in **Metadata API Keys**; without it, they are made from the cover.

## Using DVinyl

### Web interface

The Web UI is the whole application: collections, shelves, the barcode scanner, sharing and the admin pages. To use it as a phone app, open it on your phone over HTTPS and add it to your home screen; the camera scanner needs HTTPS too.

DVinyl has no "forgot password" link. Keep your password in a password manager, or make a second administrator on the Instance admin page.

### Actions

- **Show Setup Token** — shows the token the setup page asks for. It is only needed until your first account exists.
- **Metadata API Keys** — the free keys DVinyl uses to look up covers and details. A media type stays off until one of its services has a key. Clear a field to remove that key.

### Privacy

DVinyl fetches covers and details from the metadata services itself, so those services see your server's address. If you publish DVinyl through a tunnel to keep your home IP private, send its outbound traffic through that tunnel too. If you use a tunnel for another reason, there is nothing to change.
