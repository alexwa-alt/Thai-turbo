# Naa Dee

A game for learning everyday Thai: visit places around Bangkok, a village, a home and the hills upcountry, talk to the people there, and review the words you meet. It replaces the earlier Thai Turbo alphabet trainer, which is [still in the history](https://github.com/alexwa-alt/Thai-turbo/tree/d5b7cacaf957512de9fe305053e1b3cff26c67b2).

## What's here

| Folder | Holds |
|---|---|
| `game/` | The live game: plain HTML, CSS and JavaScript |
| `src/`, `css/`, `data/` | The pieces that `build.sh` joins into the game: behaviour, look, and content for the extra activities |
| `trials/` | Trial versions of bigger ideas, separate from the game |
| `art/` | The scripts and word list that generate the pictures and the generated files listed below |
| `tests/` | Automatic play-throughs on phone and laptop sizes |
| `tools/` | Short scripts for combining and checking changes |

The game runs as a Claude artifact. Conversations and online saving need Claude, so they don't work if you open `game/index.html` elsewhere. Reviews, lessons and stories keep progress in the browser.

## What you can do in it

- **Two storylines:** a housewarming that keeps going wrong, then a road trip upcountry.
- **29 places** to visit, with words to meet, people to talk to and small jobs to do.
- **Thai script, one symbol at a time:** 44 symbols. Words turn into Thai in the subtitles once you know their symbols.
- **Extra practice:** everyday words, counting words, word families, fast speech, tones, a hands-free round, signs, an eight-chapter mystery, what to call people, small words such as ná, telling a story three times, and a weekly real-life mission.

Each extra activity can be switched off in the Menu.

## Checking a change

You need Node.js and Playwright. This joins the pieces, then runs every test, four at a time. It ends with an error if any fail:

```bash
./build.sh && tests/run.sh
```

[CONTRIBUTING.md](CONTRIBUTING.md) explains how to add an activity or new Thai.

## Rules for changes

- One change per commit, so each can be undone alone.
- Never rename or delete anything in saved progress.
- `city.js`, `skin.css`, `scene.js`, `sprites.js`, `sprites2.js`, `small.js` and `live-data.js` are generated. Change their sources in `art/`.
- New Thai carries a “Not checked yet” mark until a Thai speaker has checked it. The tutor’s answers come from the “Check the Thai” page in the Menu as a block of text: `python3 tools/checked.py answers.txt --apply` puts them in.

## Credits

Review timing uses [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) (MIT License; the full text is at the top of `game/fsrs.js`).

The fonts come from Google Fonts when the page opens: Mali, Charm and Kanit by Cadson Demak, and Noto Sans Thai Looped and Noto Serif Thai by the Noto Project, all under the SIL Open Font License 1.1.

The pictures are drawn by the scripts in `art/`. The reading figures in `trials/` were counted from the Thai National Corpus word list.
