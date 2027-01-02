# Working with the paper theatre template

What was learned building 2B2, Mekhala and Ramasun (1 January 2027). Read this before making another paper theatre tale, or before moving 2B2 into the app. The look itself is set out under “T: Paper theatre” in the [story style guide](story-style-guide.md). The [before ordering list](watercolour-ink-guide.md#before-ordering) applies to paper theatre too. General advice for any tale is in the skill’s [lessons](../../.claude/skills/new-storybook/lessons.md).

## What is in the template

Everything is in [`trials/storybook/2B2/`](../../trials/storybook/2B2/).

| File | Does | Reuse for a new tale |
|---|---|---|
| `book.js` | Screen fitting, puppets, pages and words, drawing, sound, taps | Keep the engine; replace `PAGES`, `STOPS`, `CAST` and the rigs |
| `boxes.js` | Screen measuring (also the upright phone), dialogue boxes and how they arrive | Keep |
| `popup.js` | Pop-up book opening and curtain call | Keep the method; the pieces it cuts are this story’s |
| `extras.js`, `stage.js` | This story’s moments of wonder, night and ending | Mostly story-specific |
| `cut.py`, `cut_book.py` | Cut the magenta sheets into `pieces.js` and `art.js` | Change the names and grid |
| `prompts/` | The picture requests that worked | Copy and adapt |
| `build.py` | Puts scripts and fonts into one HTML file | Keep |

To remake the art, then the page:

    K=story-assets/T-papercard/_sheets
    python3 trials/storybook/2B2/cut.py $K/parts/2B2-mekhala-parts.webp      # Mekhala; run inside the 2B2 folder
    python3 trials/storybook/2B2/cut_book.py $K/page1 $K/anchors            # everything else
    python3 trials/storybook/2B2/build.py

## Pictures

- Approve one anchor picture of each lead and one scene first. Then one parts sheet, and test that puppet moving before drawing the rest.
- Ask for a puppet as separate pieces on flat magenta, on a grid, with **no pins drawn**. Pins are drawn in code from one pin picture.
- Say that every bare skin piece is the same colour.
- Heads come out large. Scale them to about 0.9.
- Put the head behind the body and cut off the body’s bare neck stub, so the neck tucks into the collar.
- Check which way the body faces as well as the face. Flip in code.
- A skirt cut into two legs reads as trousers. The owner accepted this once; ask again for a new character.
- A flat card shape, such as a cloud, needs a second layer glued on it or it looks like backing card.
- Props come eight to a sheet. Word boxes, rice ages and frogs all came from sheets.
- Keep the source sheets. The cutting scripts need them; they were nearly left only in a shared folder outside git.

## Puppets

A rig row is `[name, parent, image, pivot in the piece, where that pin sits, scale, turn, swing limit]`. `order` lists the pieces back to front and says which pins to draw over each.

- Movement is a **posed step**: four small jumps, then a loose swing on the pin (`pose`). Smooth tweening looks wrong.
- A bent arm needs an elbow. Swinging it from the shoulder looks broken.
- A held object lies across the fist at a right angle to the forearm, drawn behind the hand, butt showing. The axe took three goes.
- A thrown object returns to the hand that threw it.
- A bow is a fold at the waist (`bend`), with head and arms coming down with it.
- Measure feet from painted pixels, not image edges, or figures float above the floor.

## Scenes and screens

- The scene is 900 units tall and 1600 to 2500 wide, fitted whole. Wider than the 1950-unit pop-up book, the house and farm scenes are centred (`homeX`) and everything else is placed as a share of the width.
- Pages are `STEP` (2600) apart on one long wall. `STEP` must be larger than the widest screen.
- **Test these shapes.** The owner reads inside the Claude iPhone app, which is not Safari:

| Case | Page area |
|---|---|
| iPhone, Claude app, turned with rotation unlocked | 734 × 315 (the app’s bar above, notch margins at the sides) |
| iPhone, Claude app, rotation locked, phone held sideways | about 393 × 734, drawn turned a quarter |
| Laptop | 1440 × 900 (thin bars top and bottom are normal) |

- `foot()` leaves a margin under the scene when an app bar sits above it. The page cannot draw under that bar.
- An upright phone gets the whole `body` turned with CSS. Anything that measures the screen or a tap must use `VW`, `VH`, `rect()` and `local()` from `boxes.js`, never `innerWidth`, `clientX` or `getBoundingClientRect` directly.
- Dim gradually into night so that a lamp, lightning and gold light have something to stand against.

## Words and dialogue boxes

- One paper object per speaker, with a round portrait inside it. Two speakers take opposite top corners.
- Boxes must not cover a face, at any screen shape. `Boxes.faces` supplies where the faces are; check every line on contact sheets.
- Each box art has a clear middle (`SAFE`). Keep ornaments off it.
- Use the app’s fonts: Mali, Charm for titles, Noto Sans Thai Looped for story lines. Load them before measuring.
- **Draw a box that folds, unrolls or fans open as a picture on a canvas.** iPhones showed blank panels, or left a clipped corner unpainted until the movement stopped. A desktop browser showed neither fault.

## Pop-up book opening and curtain call

- Real 3D: a tilted floor and torn-edged pieces at several depths. A single flat picture on a tilted book was rejected.
- The crease must match the way the cover opens. Every piece stays inside the pages, on its own glued foot, and rises only when the cover is flat.
- Never show a straight cut edge of the scenery. Panning across to the book showed one; fading to black and raising the lights fixed it.
- Push in slowly, with no side-to-side wobble. Keep the book visible until the real page covers it.
- The curtain call that was kept: black, dim lights up on the book, one lead’s light blazes and reveals the cast, bows, her crystal glows with a strong pulse every 1.5 seconds, the book folds shut. A wall of all the scenes and falling confetti were both replaced.
- **Memory:** the first version crashed a phone. Draw pieces no larger than the screen shows, trim them, size the stage in screen pixels, free them while the book is read, and avoid masks and per-frame filters over 3D.

## Sound

Made in code. Use thunder only at story moments (here: before the child asks, the giant breaking in, and the axe throws). Keep rain far under it (gain 0.04). Nobody has heard the sound by ear during building, and a phone speaker barely plays deep rumble.

## Checking

- `at.page(page, line)`, `at.end(t)` and `at.title(t)` jump to a moment.
- The test browser draws only a few frames a second, so freeze a moment by setting `title` or `endT` repeatedly. For box arrivals, replace `Boxes.tick` and step it by hand.
- Screenshots show layout, not movement, sound or iPhone drawing faults. Say so, and ask for a screenshot from the phone early.

## Still not done

A Thai speaker’s check; listening to the sound; reading aloud and recording (the app's copy has both, not yet tried on a phone); portrait tablets.

## 2B2 in the app

A story added to the game keeps to a handful of files: join its pictures into one file, as 2B2 does, or put them on sheets ([how](storybook-in-the-app.md#pictures-go-in-on-sheets)).

The app runs its own copy of this template, in `src/tales/2b2/`. See “A tale with its own player” in [storybook-in-the-app.md](storybook-in-the-app.md). A fix to the template here does not reach the app by itself.
