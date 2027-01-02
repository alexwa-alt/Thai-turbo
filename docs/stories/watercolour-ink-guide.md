# Working with watercolour and ink wash

What was learned making 4C1, “Love letters on the ferry” (2 January 2027): a present-day story in thin watercolour with memories in ink wash and one red. Read this before ordering pictures in either look. For the paper theatre look see [its own guide](paper-theatre-guide.md). General advice for any tale is in the skill’s [lessons](../../.claude/skills/new-storybook/lessons.md).

## What the pictures cost, and where the waste was

50 pictures, all through the Batch API, about **US$1.18** for the pictures (9 at 1K, 41 at 2K; Google’s batch prices on the day, reading costs not included). Every request in `trials/storybook/api-usage.csv` came back with a picture: **Gemini refused nothing**. The waste was pictures that came back and could not be used as they were:

| | Count | About |
|---|---|---|
| Replaced by a second request | 4 | US$0.10 |
| Made and never shown (two lettering trials, one closed-eyes edit) | 3 | US$0.08 |
| Shown only after a patch in code, or replaced by code | see below | free, but hours of work and several rounds with the owner |

Nearly all of it came from deciding something **after** ordering. The [checklist](#before-ordering) below is the fix.

## Redone or patched: what each request should have said

The “say this” wording has not been tried with Gemini. Treat it as a starting point.

| Picture | What was sent | What came back | Say this next time |
|---|---|---|---|
| Ferry pages `p14-early`, `p16-give` | “On the wooden river ferry”, with pictures of the people only | A steel boat with metal benches, a different boat from page one | Attach the approved picture of the place, and list its parts: “the SAME old wooden ferry as the last reference: timber posts, timber roof with a rolled canvas blind, slatted benches, plank floor, low wooden rail. Not a steel boat” |
| Same page, `p14-early` again | “The collector nods towards the far right, where the old man sits” | Neither of the two on the left seemed to be talking to the other, so readers could not tell how she knew the man | Say who looks at whom for **every** person: “the woman and the collector face each other, mid-sentence; neither looks at the seated man; he looks at the river” |
| `p10-shop` | “Showing her the rusty tin”, with no picture of the tin | A round tin. The tin is a flat rectangle everywhere else | Attach the approved picture of each recurring object and state its shape and size: “a flat rectangular hinged tin, rounded corners, rusty blue-green and cream, as wide as a paperback” |
| Four first scenes | Ordered in the same job as the characters, so with no character picture | Her hair is shorter than on her own anchor (one of these pictures is in the book); one young man’s shirt gained a flower pattern, which spread to two later pages | Order characters first, approve them, then order scenes with them attached. Name hair length and plain clothes: “straight black hair to below the shoulders; plain unpatterned shirts” |
| `p16-read` (close-up by the water) | “The bright river behind him”, character picture only | Wooded hills, not the Bangkok bank | Attach the river background to every outdoor close-up |
| Interiors `p6`, `p10`, `p11`, `p13` | “Paint right to all four edges; no white border” | A ragged white margin anyway | Untried: “the walls and floor carry on past every edge of the picture”. Or accept the margin and check the words don’t sit on it |
| `p12-wait` (a boat leaving) | Boat painted into the river | It could not sail. The boat was cut out in code and the water behind it repainted (`lift_boat.py`) | List every moving thing first. Order the background without it, and the thing on its own |
| Sweet and basket on the prop sheet | Four objects, style words but **no picture** attached, “one single sweet” | Glossy and close to a photo beside the painted pages; the owner asked twice for something more painterly | Order props **after** the scenes, with a finished page attached: “paint these exactly as the objects in the attached page are painted: flat washes, broken pen line, no highlights”. Cutting the object out of a finished page is better still, and free (`make_sweet.py`) |
| Sweet wrapper on the pier and tin pages | Never in a request: the clue was added once the pages existed | A code-drawn wrapper that looked pasted on; shrunk and faded twice | Settle every clue in the storyboard and name it in the page’s prompt |
| Pages after sunset | No time of day in most prompts after the sunset | Daylight. Tinted in code (`dusk()` in `book.src.html`) | Give every page a time of day in the storyboard and in its prompt. If one place appears at two times, paint it once and edit the light |
| Sun behind the far bank | Sky and houses in one painting | A code sun drew in front of the houses until a mask was cut from the painting | If something must pass behind scenery, order sky and foreground apart, or plan a mask |
| Title lettering, three styles | Brush, watercolour, dry brush | One used | Fine if the owner is to choose a style. If the style is settled, order one. The Thai title and “The End” were made from a font in code, free |

## What worked first time

Copy these. The exact requests are in `trials/storybook/4C1/prompts/`, and the two style blocks are `NOW` and `THEN` in `trials/storybook/4C1/anchors.py`.

- **Two style blocks, copied word for word** into every request of that look, with a “DO NOT INCLUDE” line.
- **A character on flat magenta** (“full body from head to feet, completely uncropped, standing, facing three-quarters to the right”), then each new pose from that picture.
- **Distinct faces written out once** and reused: height, face shape, one marking (“a dark mole high on his left cheek”). The same two men stayed themselves across fifty years of story.
- **“Keep every head well inside the frame, and keep the bottom left corner calm and empty, because words are laid over it.”**
- **Edits** (“Change ONLY …; everything else identical”): closed eyes, a lifted seat board, one person turned round, the tin reshaped. They came back lined up, so one can fade into the other.
- **An ink memory made by editing the watercolour** of the same spot (`e-p18-then`, `e-p7-then`): it blooms over the original exactly.
- **A deck with the open parts in flat magenta** over a separate river: the river can drift behind the boat.
- **One composition for two beats**: the sitting picture used as the reference for the standing one (`p8-collector` → `p7b-meet`).
- **Paper objects on a magenta sheet** for speech boxes, six in one picture.
- **Ink pages that fade into bare paper** (“Leave plenty of empty paper around the subject”): words sit on the paper with no box behind.

## Before ordering

1. The story is agreed page by page, including clues, and who the reader should think is speaking.
2. A list of: every recurring **person**, **place** and **object**, each with an approved picture to attach; every **moving thing**; every page’s **time of day**.
3. Order in this order: characters and places → scenes and objects (with those attached) → edits of finished pictures. Each is a batch job.
4. Ask the owner before each paid request, retries included.
5. Put every picture on one contact sheet and check each against the list: faces, hair, clothes, the place, the objects, who looks where.

## Movement and page changes the owner approved

- One kind of page change throughout: a wash of the next painting spreading over the last. Anything that leaves the screen should leave the same way; a plain fade stood out.
- Words appear one line at a time, only on a tap, and nothing that belongs to a line moves before it.
- A hinge or fold needs true perspective and a shadow, or it looks like it springs out.
- A held “freeze” looked like a glitch. A camera flash with a glow building to it read as a moment.
- A picture that grows should be a camera move: never change one side of a paper object’s size.
- Light effects should finish within the line that starts them, not wait for another tap.
- Code-drawn objects beside paintings should be small, still and quiet.

Reusable code for these is in `trials/storybook/4C1/book.src.html`: `washBlooms` (the wash), `card` and `envelopeAt` (a folding letter going into an envelope), `handmade` (torn handmade paper), `shopTag` (a tag on red thread), `sunset` and `dusk` (evening light).
