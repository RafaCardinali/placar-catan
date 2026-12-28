# CATAN scoreboard

A scoreboard for CATAN (3–4 players) and CATAN Duel (2 players) on a single tablet or phone. It counts every kind of point and shows where each one came from. The interface is in Brazilian Portuguese.

**Open the app:** https://rafacardinali.github.io/placar-catan/

This is an unofficial fan project. It is not affiliated with or endorsed by CATAN GmbH, and uses no official art. CATAN is a trademark of CATAN GmbH.

## Install on a tablet or phone

Open the link above once with internet access. After that it works offline.

- **Android (Chrome):** menu ⋮ → *Add to Home screen* → *Install*.
- **iPhone and iPad (Safari):** Share → *Add to Home Screen*.

Matches are stored only on the device.

## Development

The [spec](docs/superpowers/specs/2026-12-28-catan-scoreboard-design.md) is the reference for what the app does.

| Command | What it does |
|---|---|
| `npm install` | installs the dependencies |
| `npm run dev` | opens the app for development |
| `npm test` | tests the rules, storage and preferences |
| `npm run build` | builds the app into `dist` |
| `npm run preview` | serves the build at http://localhost:4173 |
| `npm run icons` | regenerates the icons |

Every push to `main` runs the tests and publishes the app if they pass. Commit messages are in English and follow [Conventional Commits](https://www.conventionalcommits.org/).
