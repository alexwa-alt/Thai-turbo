# Naa Dee

A game for learning everyday Thai: visit places around Bangkok, a village and a home, talk to the people there, and review the words you meet. It replaces the earlier Thai Turbo alphabet trainer, which is [still in the history](https://github.com/alexwa-alt/Thai-turbo/tree/d5b7cacaf957512de9fe305053e1b3cff26c67b2).

## What's here

| Folder | Holds |
|---|---|
| `game/` | The live game: plain HTML, CSS and JavaScript |
| `trials/` | Trial versions of bigger ideas, separate from the game |
| `art/` | The scripts and word list that generate the pictures, `city.js`, `skin.css`, `scene.js` and `sprites.js` |
| `tests/` | Automatic play-throughs on phone and laptop sizes |

The game runs as a Claude artifact. Conversations and online saving need Claude, so they don't work if you open `game/index.html` elsewhere. Reviews, lessons and stories keep progress in the browser.

## Checking a change

You need Node.js and Playwright. There are four groups, each taking one to two minutes:

```bash
tests/run.sh 1
```

## Rules for changes

- One change per commit, so each can be undone alone.
- Never rename or delete anything in saved progress.
- `city.js`, `skin.css`, `scene.js`, `sprites.js`, `small.js` and `live-data.js` are generated. Change their sources in `art/`.
- New Thai stays switched off until a Thai speaker has checked it.

## Credits

Review timing uses [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) (MIT License).
