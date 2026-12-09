# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

- `main.ts` adds an API key to the environment only when it is non-empty: DVinyl treats any value, even a placeholder, as a configured key and sends every search for that media type to a refusal.
