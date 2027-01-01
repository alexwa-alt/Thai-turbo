# Motion catalogue

Ideas to choose from at the Design stage. Nothing here is built unless the story register says so. Code = drawn by the player, free. Art = needs extra pictures. Effort: S, M, L.

## Page to page

| Idea | What the reader sees | Suits | Needs |
|---|---|---|---|
| Ink bloom | the next page spreads from a tapped spot like a drop in water | ink wash, 1B1 | code S |
| Lamp out, lamp on | each light goes out; the dark opens on the next room | 1A3, 1C3 | code S, art: lit and unlit |
| Tilt down the ladder | the view travels down or up one tall painting | 1A3, 3B2 dive | art: tall picture, code S |
| Lifted lid | the small world's ceiling rises and a huge sky floods in | 1B1 | code M |
| Long scroll | pages are one painting; the reader slides along it, figures repeat as time passes | murals: 3A1, 4A1 | art: wide pictures, code M |
| Zigzag band | a gold sinthao band sweeps the old scene away | M stories | code S |
| Through the rooftops | a mural panel's roof lifts to show the next room | 2C3, 5B1 | art M, code M |
| Rising water | water climbs the page; what is under it is the next scene, seen rippling | 4A3, 2A2 | code M |
| River sweep | the current carries the scene away like floating paint | 2B1, 4B1 | code M |
| Lightning | a white flash; the next scene is there as the after-image fades | 2B2 | code S |
| Curtain of rain | rain thickens until it hides the page, then thins on the next | 2B3, 5C1 | code M |
| Passing shape | a trunk, bus or elephant crosses close to the lens and wipes the page | 2A2, 2C2, 5C2 | art S, code S |
| Window of the bus | scenery streaks past the glass and settles somewhere new | 2C2 | art S, code S |
| Turning letter | the sheet folds up; the next scene is on its back | 4C1 | code M |
| Notebook page lifts | a real page curl, with writing that becomes the picture | 5C1 | code M |
| Screen change | puppets leave the lamp-lit screen; new ones arrive, huge then sharp | P stories | code M |
| Map line | a drawn line travels a map and the place opens from its end | 5C2, 3C3 | art S, code M |
| Colour drains, colour returns | the page fades to line, the next fills with colour | 3A3, 2B3 | code S |

## Arrivals (how a page builds)

| Idea | Suits |
|---|---|
| Staged paint: washes, plants grow, outline then colour (**used: 1A2**) | do not reuse as the signature |
| Ink strokes land one at a time, a creature per stroke | ink wash |
| Gold first: gold leaf presses on, colour follows | M |
| Silhouettes slide up on rods from below the screen, joints swinging | P |
| Lantern or torch: only what the light touches exists | 2A3, 3A3, 1C3 |
| Pop-up book: flat pieces stand up from the fold | 3C1, 4C3 |
| Paper cut-outs dropped and settling, with shadows | 5A3, 3C1 |
| Pattern first: curls of cloud and water grow, the scene fills the gaps | N |
| Memory: faint pencil, then only the remembered thing takes colour | 3C3, 5C1 |
| Card puppets pinned together: pieces are laid down one by one, then joined at their brads | T (paper theatre) |

## Life on the page

Wind crossing grass, washing and hair; rain and rings on water; reflections that wobble; fireflies; smoke and steam curling; lamp flicker with swinging shadows; clouds drifting; birds crossing; fish shadows; a gecko that turns up everywhere; breathing and blinking; hair-thin "boiling line" shimmer; parallax as the phone tilts (needs permission on iPhone).

For the T (paper theatre) look: limbs and heads swing round visible pins in small, stiff stop-motion steps, and the front, middle and back layers shift by different amounts. The rules are under “How it moves” in `docs/stories/story-style-guide.md`. Built in 2B2: see `docs/stories/paper-theatre-guide.md`.

## Taps and reading

- Tap a thing: it answers (moves, glows, grows its word).
- Tap a word: the thing it names lights up.
- Drag to lift, pour, wipe fog off a window, or hold to blow out a lamp.
- Read a line aloud: the picture answers when the line is done (needs the recording feature).

## Devices tied to a plot

| Story | Device |
|---|---|
| 1A3 | one lamp goes out per goodnight; the gecko to find |
| 1B1 | the world is a small circle that widens each time the frog peeks |
| 1C3 | the reader flips the switch at the end |
| 2A2 | splashes get bigger until one wets the screen |
| 2C2 | clues collect in the bag and can be re-opened |
| 2C3 | gold leaves pile in a tin; the shrine brightens with cleaning |
| 3A3 | each colour found returns to the whole picture |
| 3C1 | a painted line splits the stall, and fades as they join |
| 4C3 | each fib stays on screen, piling up until the confession |
| 5A1 | the child's changes redraw the puppets as they watch |
| 5C1 | the notebook's words appear just before they happen |
| 5C2 | today's street fades to show the canal underneath |

## Where to look for more

GL Transitions (npm `gl-transitions`, about 500 ready-made picture-to-picture effects, nearly all MIT licence): for example InkBleed, WatercolorDissolve, FoldedInk, PaperTear, InvertedPageCurl, RainPuddle, ShadowPlay, SkyLanterns, PetalGust, LeafWipe. Check the licence of each before use.

Six of these are built as full demos in `trials/storybook/transitions/` and approved by the owner (lamps out, lifted lid, lantern light, rising water, turning letter, the old canal). None is in a story yet. See [wonder.md](wonder.md).
