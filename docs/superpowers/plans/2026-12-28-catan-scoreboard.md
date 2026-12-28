# CATAN scoreboard: implementation plan

**Goal:** an installable web app that counts every point of CATAN and CATAN Duel on a single device.

**Architecture:** rules are pure functions (`src/rules`), independent of the screen. React screens read the match and dispatch actions. The match is saved on the device after every action.

**Stack:** React 19, TypeScript 7, Vite 8, Vitest 5, vite-plugin-pwa 2, bundled Archivo font.

**Spec:** [2026-12-28-catan-scoreboard-design.md](../specs/2026-12-28-catan-scoreboard-design.md)

## Global constraints

- Interface text in Brazilian Portuguese; code, commits and documentation in English.
- No official CATAN logo, art or icon.
- Touch targets of at least 48 px.
- Bonuses and advantages shown with ★ and text, never by color alone.
- No network during a match: no external font, script or image.

## Review focus

1. Unreadable saved match, or one from another version: discard with a notice, never a blank screen (`storage.test.ts`).
2. Several fingers at once on different panels: every tap counts.
3. A tap that moves a bonus can take someone to the goal without them touching anything: that player is announced (`rules.test.ts`).
4. An empty name becomes "Jogador N"; a long one is clipped without breaking the panel.
5. Turning the device mid-match changes the layout without losing anything.

## Tasks

- [x] **Rules** — `types.ts`, `bonus.ts`, `base.ts`, `duel.ts`, `match.ts`, with one test per acceptance criterion from 1 to 8.
- [x] **Storage** — `storage.ts`: save and load with validation and a version number.
- [x] **Screens** — `Home`, `NewMatch`, `Play` and `Final`, built from `Panel`, `Honeycomb`, `TouchButton` and `Dialog`.
- [x] **Install and offline use** — manifest, icons, service worker and wake lock.
- [x] **Rotation and themes** — `preferences.ts`, `ThemePicker.tsx` and the tokens in `styles.css`.
- [x] **Publishing** — tests, build and GitHub Pages in `.github/workflows/publish.yml`.
