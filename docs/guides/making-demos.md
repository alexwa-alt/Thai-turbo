# Making demos: where everything is

A demo is a small stand-alone page for trying out an idea (a page transition, an animation, an art style, a new look for a place) before it goes into the game. This page only says where things are. The linked files hold the method.

**In a hurry?** For a storybook transition, read [wonder.md](../../.claude/skills/new-storybook/wonder.md), then open [`trials/storybook/transitions/`](../../trials/storybook/transitions/).

## Storybook transitions

The six demos the owner called "stunningly beautiful": lamps out, lifted shell, lantern light, rising flood, folding letter and canal underneath.

| To find | Look in |
|---|---|
| The method, each of the six beat by beat, flashing limits, traps, a code skeleton | [`wonder.md`](../../.claude/skills/new-storybook/wonder.md) |
| The six demos and the page that plays them (list `D`, near the end) | `trials/storybook/transitions/index.html` |
| Drawing tools: light, paint, water, particles, camera (listed at the top of the file) | `trials/storybook/transitions/fx.js` |
| Screenshot checker: stills at chosen moments, errors, drawing time | `trials/storybook/transitions/shots.js` |
| The owner's private copy to watch | [Storybook transition demos](https://claude.ai/artifact/NB3cHBm4omWkdaGQmBAXwu) |

## Choosing what to demo

| To find | Look in |
|---|---|
| Ideas not built yet: transitions, arrivals, small movement, taps | [`motion-catalogue.md`](../../.claude/skills/new-storybook/motion-catalogue.md) |
| What is already used or reserved for a story, so each feels different | [`story-register.md`](../stories/story-register.md) |
| What happens in each story | [`story-briefs.md`](../stories/story-briefs.md) |
| Art styles and their codes, in words | [`story-style-guide.md`](../stories/story-style-guide.md) |
| What this owner liked and rejected | [`lessons.md`](../../.claude/skills/new-storybook/lessons.md), [`motion.md`](../../.claude/skills/new-storybook/motion.md) |
| Ready-made pictures, and the rule to declare any reuse | [`story-assets/README.md`](../../story-assets/README.md) |
| Making new pictures (costs money: agree it first) | [`pictures.md`](../../.claude/skills/new-storybook/pictures.md) |

## Earlier storybook trials

All in `trials/storybook/`. Useful as examples.

| Page | Shows | Its scripts |
|---|---|---|
| `play.html` | The finished buffalo book, with Gemini pictures | `play.js`, `story.js`, `art/` |
| `live.html` | Its first page painting itself, then moving | `live.js`, `art/` |
| `book.html` | An earlier book drawn entirely in code | `book.js`, `pages.js`, `story.js`, `brush.js`, `cast.js`, `watercolour.js`, `mural.js`, `puppet.js` |
| `index.html` | One scene in three styles: watercolour, temple mural, shadow puppet | `page.js`, `brush.js`, `cast.js`, `watercolour.js`, `mural.js`, `puppet.js` |

`play.html` is the trial. The version in the game is separate: see [storybook-in-the-app.md](../stories/storybook-in-the-app.md).

## The reward for a new thing at home

`trials/home-reward/` (`index.html`, `demo.js`): the gold sunburst hero moment and the fly-home to the room, for the speaker, fish tank and lucky cat. A trial, not in the game. `seek(id, seconds)` shows any moment.

## Demos of places in the game

| Folder | Shows | Check it with |
|---|---|---|
| `trials/rooms/` | Rooms repainted with moving light and rain | `look.js`, `check.js` |
| `trials/areas/` | The four area pictures, put together by `build.js` from `scenes/` and painted layers | `look.js` |

How to run each script is in the comment on its first line.

## Steps for a new transition demo

1. Read `wonder.md`, and check the register so the idea is new.
2. Make a new folder in `trials/storybook/` with your page and a copy of `fx.js`. Leave the six approved demos unchanged.
3. Copy the player from the end of `transitions/index.html`. It provides `seek` and `render`, which the checker needs.
4. Check it from the top of the repository, then look at every sheet it saves. This example checks the first approved demo at 4 and 11 seconds:

   ```
   NODE_PATH=$(npm root -g) node trials/storybook/transitions/shots.js trials/storybook/transitions/index.html '[[0,[4,11]]]' /tmp/shots
   ```

5. Publish it as a private artifact, with `fx.js` beside the page. Say what wasn't tested, such as smoothness on a real phone.
6. If the owner approves it, add it to `story-register.md` and to this page.
