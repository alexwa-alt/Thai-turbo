# Making the pictures

## Style text

Download the art document's `index.html` (read_file with `paths`), then:

    python3 .claude/skills/new-storybook/style.py <that index.html> "W -W6 TK2"

It prints the STYLE and DO NOT INCLUDE blocks from the owner's feature codes. A leading `-` removes a feature. `TK-a` borrows one reference picture's treatment. Never send an artist, film or character name to Gemini.

## Order through the Batch API (the default)

**Send every Gemini art request through Google's Batch API**, including poses, edits, blinks and retries. It costs about half as much as an on-demand request (US$0.0168 for a 1K picture from `gemini-nano-banana-2.1`, US$0.0252 for a 2K one from `gemini-nano-banana-3`, Google's price page, 2 January 2027). The owner's standing rule, 2 January 2027. Use an on-demand request (`gem.py`) only if the owner asks for one.

    python3 trials/storybook/batch.py submit REQUESTS.json JOBS.json         # one job per model
    python3 trials/storybook/batch.py collect REQUESTS.json JOBS.json OUTDIR # run again until none are pending

`REQUESTS.json` is a list of `{key, model, aspect, size, prompt, refs?}`, where `refs` are reference picture paths from the top of the repository. `trials/storybook/4C1/pages2.py` is a worked example.

- Google's target is within 24 hours and a job expires at 48. The 4C1 jobs came back in about half an hour or less.
- Order in rounds: anchors first, then everything that can be made from them in one job, then the edits that need a finished picture. Build the pages while a job runs.
- An edit that changes one thing (closed eyes, a lifted board) came back lined up with its original, so the two can be faded into each other.
- The script adds each result to `api-usage.csv`. It does not use `SIZE` or `GEMINI_IMAGE_MODEL`: the model and size are in each request.

## The key

- Batch needs a key with billing. On 2 January 2027 only `GEMINI_API_KEY3` was accepted; `batch.py` tries them in order by itself.
- The keys are the environment variables `GEMINI_API_KEY1`, `GEMINI_API_KEY2` and `GEMINI_API_KEY3`. Try them in that order. Never print or commit a value.
- `gem.py` takes the variable's **name**: `GEMINI_KEY_VAR=GEMINI_API_KEY1`.
- A changed variable loads only after the session has been left idle for about 10 minutes. A network secret does not work for pictures.
- Errors: 402 means prepaid credit has run out; 429 means the key is over its limit or has no picture allowance. Move to the next key.

## Which model

Use the cheap recipe. The prices in this table are on-demand ones, so a batch order costs about half. It was tested on watercolour only ([tales-art-costs.md](../../../docs/stories/tales-art-costs.md)). Set the model and size every time, because `gem.py` on its own uses the expensive model.

| Piece | `GEMINI_IMAGE_MODEL` and `SIZE` | About, each |
|---|---|---|
| Sun, moon, ripples, fireflies, splashes, shadows, time-of-day tint, movement | none: draw in code | free |
| Plants, jars, mud and other props | `gemini-nano-banana-3`, 2K, as a prop sheet | US$0.065 a sheet |
| Backgrounds | `gemini-nano-banana-3`, 2K | US$0.07 |
| Characters and their poses | `gemini-nano-banana-2.1`, 1K | US$0.043 |
| Last resort (below) | `gemini-3-pro-image` | US$0.14 |

Do not use `gemini-3.1-flash-lite-image`: it saves about 1 cent a picture and did noticeably worse. Check prices are current before quoting them.

A **prop sheet** is one picture holding eight separate items, two rows of four, on flat magenta, widely spaced and not touching. `trials/storybook/cost-tests/run.py` has the prompt (`SHEET`), and `compose.py` beside it cuts the sheet up (`sheet`) and shaves any pink rim (`trim`).

## When a picture underwhelms

**Ask the owner before spending money**, retries included (2 January 2027; this replaces the standing permission to retry of 1 January). Say which piece, what was wrong, what the new prompt changes and what it costs. One yes may cover a stated number of attempts.

1. **Redo only the piece that falls short**, never the whole set. From a prop sheet, remake just that item on its own.
2. **Refine the prompt on every attempt.** Say what was wrong with the last picture and change the wording or the reference to fix it (see the prompt rules below). Never resend the same prompt unchanged.
3. Stay on the cheap model for up to **three attempts** in all, within what the owner has agreed.
4. **Last resort:** if the cheap model still consistently underwhelms on that piece, make it with `gemini-3-pro-image`, starting from the best refined prompt. Keep refining if that needs another go.

Tell the owner in the delivery which pieces were retried, how many times, and which needed the expensive model. Put what fixed a prompt in [lessons.md](lessons.md).

## Look in the library before generating

`story-assets/` holds reusable pictures tagged by style (see its README). Reuse costs nothing. Never take one from another family, and check even a same-family picture against the story's anchor. When a set is reused, use its `_reference.jpg` as the style reference for new props, so they match it. A new look gets a new set folder and catalogue entry.

## Jointed puppets (paper theatre)

One character per parts sheet: each limb, head and body separate on flat magenta, on a grid, no pins drawn, all bare skin the same colour. Test one puppet moving before ordering the rest. Details are in the [paper theatre guide](../../../docs/stories/paper-theatre-guide.md#pictures). The cheap models did this well: 2B2 needed 19 pictures, about US$1.30, with one sheet redone.

## Keep what you pay for

Save every source picture as WebP in `story-assets/<set>/_sheets/` and add the cut pieces to the catalogue. `T-papercard` is the example.

## One picture per moving thing

Gemini returns flat pictures, never layers.

- **Backgrounds** (16:9, 2K): landscape only, on cream paper with a ragged margin. Make other times of day and settings by editing the first one, so hills and horizon stay put.
- **Characters**, and any prop made on its own (1:1, 1K is enough): one subject, "completely uncropped", on "perfectly flat solid magenta #FF00FF, edge to edge; no ground, shadow or scenery". Pick another key colour if the subject is pink or purple.
- **Poses**: each is a new picture from the same anchor. A blink or second walking step is an EDIT of one picture: "change ONLY …, everything else identical".
- Draw sun, moon, ripples, fireflies, splashes and rings in code.

## Prompt rules that made the difference

- Attach a **crop of the character alone** as reference, and say: "a completely NEW picture; the attached image is only a style and character reference". Attaching a whole scene leaves bits of it behind.
- State identity colours and age in words, and what they must not be ("slate grey-violet, NOT beige; a very young calf").
- Attach no reference at all for a shapeless simple thing (the mud pool only worked this way). A prop that must look painted like the pages needs a finished page attached: 4C1’s sweet and basket, ordered without one, came back glossy.
- Attach the approved picture of every recurring person, place and object on the page, and say its shape.
- Say who looks at whom, for every person in the scene.
- Give every scene its time of day.
- Order anything that will move on its own, and its background without it.
- Order scenes only after the characters are approved, with them attached.
- To make something smaller or move it, do it in code. Asking Gemini to shrink or shift an object was ignored.
- Check which way each character faces; direction requests are often ignored. Flip in code.
- Do not ask for a transparency checkerboard.

## After generating

Check each picture against the list of people, places and objects: face, hair, clothes, the place, the shape of each object, where everyone is looking. Looking for a nice picture misses these.

Look at every picture on one contact sheet before cutting, then the cut-outs on a dark ground. Faults to fix in code rather than pay to redo: leftovers at an edge (crop), a straight cut side or foot (fade it out), a stray strip (crop), brown or clashing grass (recolour).
