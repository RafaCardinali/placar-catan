# CATAN scoreboard

A scoreboard for CATAN (3–4 players) and CATAN Duel (2 players) on a single tablet, phone or computer. It counts every kind of point and shows where each one came from. The interface is in Brazilian Portuguese.

**Open the app:** https://rafacardinali.github.io/placar-catan/

This is an unofficial fan project. It is not affiliated with or endorsed by CATAN GmbH, and uses no official art. CATAN is a trademark of CATAN GmbH.

## Install on a tablet or phone

Open the link above once with internet access. After that it works offline.

- **Android (Chrome):** menu ⋮ → *Add to Home screen* → *Install*.
- **iPhone and iPad (Safari):** Share → *Add to Home Screen*.

Matches are stored only on the device.

## Use on a computer

The same link opens a screen made for computers, with every player side by side and the history next to them. *Formato da tela*, on the home screen and in the menu, switches between the computer and tablet screens.

| Key | What it does |
|---|---|
| `←` `→` | picks the player |
| `↑` `↓` | picks the counter |
| `+` `−` | adds or removes 1 |
| `C` | upgrades a settlement to a city |
| `Ctrl` + `Z` | undoes the last action |

The first key only shows where the selection is.

## Development

The [spec](docs/superpowers/specs/2026-12-28-catan-scoreboard-design.md) is the reference for what the app does.

| Command | What it does |
|---|---|
| `npm install` | installs the dependencies |
| `npm run dev` | opens the app for development |
| `npm test` | tests the rules, storage, preferences, screen choice and keyboard |
| `npm run build` | builds the app into `dist` |
| `npm run preview` | serves the build at http://localhost:4173 |
| `npm run icons` | regenerates the icons |

Every push to `main` runs the tests and publishes the app if they pass. Commit messages are in English and follow [Conventional Commits](https://www.conventionalcommits.org/).
