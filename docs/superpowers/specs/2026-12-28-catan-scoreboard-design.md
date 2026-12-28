# CATAN scoreboard: spec

Status: **approved on 2026-12-28**. This spec is the single reference for development: anything not listed here must be added here before it goes into the app.

Legend: **[requested]** = asked for by the user. **[proposed]** = suggested decision, open to correction.

## 1. Goal

- [requested] A tablet and phone app that keeps score for CATAN and CATAN Duel (Rivals for CATAN).
- [requested] It counts every kind of point, not only victory points.
- [requested] It is easy to manage during the game.
- [requested] A single device, preferably a tablet, on which everyone scores.

**Success:** a whole match is recorded without paper, and at any moment the table can see what each player has and where every point came from.

**Failure, even if it works:** using the app slows the game down, or only one person can read and tap the screen.

## 2. Out of scope [proposed]

- Expansions and 5–6 player matches.
- Counting resources in hand, dice and timers.
- Several synchronized devices, accounts, and needing internet during a match.
- Turn tracking.
- Effects of individual Duel cards.
- Official CATAN art, logos or icons: the look is original.

## 3. Rules: CATAN (3–4 players)

| Item | Entered by | Victory points |
|---|---|---|
| Settlements (0–5, starts at 2) | player | 1 each |
| Cities (0–4, starts at 0) | player | 2 each |
| Road length (0–15, starts at 1) | player | 2 for the holder of the longest road |
| Knights played (0–14, starts at 0) | player | 2 for the holder of the largest army |
| Revealed point cards (0–5, starts at 0) | player | 1 each |

Default goal: 10, adjustable.

**Longest road**
1. Needs a length of at least 5.
2. The holder keeps it on a tie; it must be exceeded to be taken.
3. If the holder's road shrinks and is no longer the longest, the bonus goes to whoever alone has the longest one with 5 or more. If other players tie, or nobody has 5, nobody holds it.

**Largest army:** needs at least 3 knights and follows the same tie rule.

**Secret cards** [proposed]: everyone sees the screen, so point cards are only entered once revealed. The total shown is always the public one.

## 4. Rules: CATAN Duel (2 players)

| Item | Effect |
|---|---|
| Settlements (starts at 2) | 1 victory point each |
| Cities (starts at 0) | 2 victory points each |
| Victory points on cards | added directly |
| Trade | trade advantage: 1 victory point |
| Strength | strength advantage: 1 victory point |
| Skill | shows who leads, for the Celebration event |
| Progress | shows the hand limit: 3 + progress points |

- Every counter goes from 0 to 99.
- Trade or strength advantage: at least 3 points **and** more than the opponent.
- [requested] Tie on trade or strength: the holder loses the benefit and nobody scores. It only comes back when one player has more points than the other (and at least 3).
- Skill: nobody is highlighted on a tie.

Preset goals: introductory 7, theme 12, Duel of the Princes 13. Any other can be set.

In both games the goal ranges from 3 to 20.

## 5. Screens

### 5.1 Home
- "Continue match" when one is in progress.
- "New match": pick the game, the players' names and colors, and the goal.
- Starting a new match while another is in progress asks for confirmation.

### 5.2 Match on a tablet

[requested] All the information faces the same way. With the screen in landscape the content is rotated 90°, so it reads upright for someone using the tablet vertically.

```
┌───────────────┬───────────────┐
│    ANA  8     │    BIA  6     │
│ Settl.   − 2 +│ Settl.   − 2 +│
│ Road     − 6 +│ Road     − 4 +│
│  ★ longest +2 │               │
├───────────────┼───────────────┤
│   CAIO  7     │    DAVI  5    │
│ Settl.   − 3 +│ Settl.   − 1 +│
│ Cities   − 1 +│ Cities   − 2 +│
├───────────────┴───────────────┤
│ ↶ undo      goal 10      ⟳  ≡ │
└───────────────────────────────┘
```

- **Rotate** [proposed]: a button on every tablet screen turns everything by 90° per tap. The app remembers one position for landscape and another for portrait. Defaults: 90° in landscape, 0° in portrait.
- Menu, announcements and history rotate along.
- With 3 players: two panels on top and a wider one below.
- In the Duel: both panels side by side, with the same counters at the same height.
- The menu can still turn each panel towards its own player; this is optional and off by default. In that mode the middle strip repeats undo, goal and menu for both sides.
- Each panel shows a honeycomb: one hexagon per point up to the goal, with the icon of where the point came from.

### 5.3 Match on a phone [proposed]
- Everyone's total at the top. Below it, the full panel of the selected player; tapping a name switches panels.
- In the Duel, a table compares both players and the panel edits the selected one.
- Used when the shortest side is under 600 px or the longest is under 768 px. Phones have no rotation control: the screen follows the device.

### 5.4 Player panel
- The total stands out.
- Each row shows the counter, the − and + buttons and how many victory points it earns.
- "Upgraded to city" button: removes 1 settlement and adds 1 city in one tap. Disabled without settlements or at the city limit.
- Bonuses and advantages are shown with ★ and text, never by color alone.

### 5.5 End of the match
- When someone reaches the goal, an announcement shows their name and the options to finish or keep playing.
- The app does not finish on its own, because a win only counts on the player's own turn. The panel of whoever reached the goal stays marked.
- After "keep playing", the announcement only returns if the player drops below the goal and reaches it again.
- The final screen shows the breakdown of everyone's points and offers a new match with the same players. It is also possible to go back to a match ended by mistake, or to finish from the menu before the goal.

### 5.6 Colors and themes [requested]

- Pastel tones instead of strong colors, including the player colors and the app icon.
- Four themes: **Breeze** (default, light aqua), **Lavender**, **Sand** and **Night** (dark, soft tones).
- Themes are changed on the home screen and in the match menu, apply at once and are remembered.
- All text keeps a contrast of at least 4.5 against its background in every theme.

## 6. General behavior

- **Undo:** one action at a time, back to the start of the match, also restoring who held each bonus.
- **History:** list with player, action and time.
- **Saving:** automatic on every tap. Closing the app or restarting the device does not lose the match. Unreadable saved data is discarded with a notice.
- **Screen stays on** during a match when the device allows it; otherwise the app works as usual.
- **Offline** after the first visit.
- **Touch:** buttons of at least 48 px; several players can tap at once. A tap never triggers what opens under the finger, such as the goal announcement.
- **Language:** the interface is in Brazilian Portuguese. [requested] Code, commits and documentation are in English.

## 7. Approaches

| Option | Pros | Cons |
|---|---|---|
| **A. Installable web app (chosen)** | One codebase for Android, iPhone, iPad and desktop; installs from a link; no store or fee | Needs a web address to install; not listed in stores |
| B. Native app with Expo | Can go to the stores | Distribution on iPhone and iPad needs a paid Apple account; more steps to install |
| C. Separate Android and iOS apps | Deepest integration with each system | Twice the work, with no gain for a scoreboard |

[requested] **A**, with React, TypeScript and Vite. [requested] Published from a public repository on GitHub Pages.

## 8. Technical structure

- **Rules** are separate from the screens: pure functions take the match and an action and return the new match. CATAN and Duel are independent modules with the same shape.
- The total is always computed from the counters, never stored.
- The holders of the longest road and largest army are stored, because they depend on the order of events.
- **Storage** is on the device itself, with a version number.
- **Publishing:** every push to `main` runs the tests and the build, and only publishes if they pass.

## 9. Acceptance criteria

1. A player with 2 settlements, 2 cities and the longest road adds up to 8 points.
2. Ana has road 5 and the bonus. Bia reaches 5: Ana keeps it. Bia reaches 6: the bonus moves to Bia.
3. The holder's road drops to 4 and two others have 5: nobody holds the bonus.
4. The largest army appears at 3 knights; another player with 3 does not take it, with 4 does.
5. "Upgraded to city" raises the total by 1.
6. Duel: trade 3 to 2 gives 1 victory point; 3 to 3 does not; 2 to 1 does not.
7. Duel: 2 progress points show a hand limit of 5.
8. Undoing the capture of a bonus returns it to the previous holder.
9. Closing and reopening the app keeps counters, bonuses and history.
10. The app opens and works in airplane mode after the first visit.
11. On a tablet with 4 players everything fits without scrolling at 1024 × 768, in landscape or portrait.
12. On a 375 px wide phone nothing is cut off and there is no sideways scrolling.
13. In landscape every panel is rotated 90° facing the same way; each tap on Rotate adds 90°.
14. The chosen theme and rotation remain after closing and reopening the app.

Rules (1–8) have automated tests; screens (9–14) are checked in a browser. Testing on a real tablet is up to the user.

## 10. Where the rules came from

- Duel: [RulesPal](https://rulespal.com/rivals-for-catan/rulebook) and [Wikipedia](https://en.wikipedia.org/wiki/The_Rivals_for_Catan), which agree on the goals 7, 12 and 13. These are unofficial sources. The tie rule was confirmed by the user.
- CATAN: general knowledge of the rules. The official site refused automated access, so these values were not checked against it.
