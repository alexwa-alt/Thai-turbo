# Making the pictures

## Style text

Download the art document's `index.html` (read_file with `paths`), then:

    python3 .claude/skills/new-storybook/style.py <that index.html> "W -W6 TK2"

It prints the STYLE and DO NOT INCLUDE blocks from the owner's feature codes. A leading `-` removes a feature. `TK-a` borrows one reference picture's treatment. Never send an artist, film or character name to Gemini.

## The key and the model

- `GEMINI_API_KEY` is an environment variable in the **Thai-turbo** cloud environment. Check it is set without printing it. A network secret does not work for pictures.
- A changed variable loads only after the session has been left idle for about 10 minutes.
- Errors: 402 means prepaid credit has run out; 429 with `limit: 0` means a free-tier key, which makes no pictures. Neither is fixed by waiting.
- 1A2 used gemini-3-pro-image (about US$0.134 per 1K or 2K picture). Check current prices; `ai.google.dev` was not reachable from the environment, so prices came from web search.

## Look in the library before generating

`story-assets/` holds reusable pictures tagged by style (see its README). Reuse costs nothing. Never take one from another family, and check even a same-family picture against the story's anchor. When a set is reused, use its `_reference.jpg` as the style reference for new props, so they match it. A new look gets a new set folder and catalogue entry.

## One picture per moving thing

Gemini returns flat pictures, never layers.

- **Backgrounds** (16:9, 2K): landscape only, on cream paper with a ragged margin. Make other times of day and settings by editing the first one, so hills and horizon stay put.
- **Characters and props** (1:1, 1K is enough): one subject, "completely uncropped", on "perfectly flat solid magenta #FF00FF, edge to edge; no ground, shadow or scenery". Pick another key colour if the subject is pink or purple.
- **Poses**: each is a new picture from the same anchor. A blink or second walking step is an EDIT of one picture: "change ONLY …, everything else identical".
- Draw sun, moon, ripples, fireflies, splashes and rings in code.

## Prompt rules that made the difference

- Attach a **crop of the character alone** as reference, and say: "a completely NEW picture; the attached image is only a style and character reference". Attaching a whole scene leaves bits of it behind.
- State identity colours and age in words, and what they must not be ("slate grey-violet, NOT beige; a very young calf").
- Attach no reference at all for simple objects (the mud pool only worked this way).
- To make something smaller or move it, do it in code. Asking Gemini to shrink or shift an object was ignored.
- Check which way each character faces; direction requests are often ignored. Flip in code.
- Do not ask for a transparency checkerboard.

## After generating

Look at every picture on one contact sheet before cutting, then the cut-outs on a dark ground. Faults to fix in code rather than pay to redo: leftovers at an edge (crop), a straight cut side or foot (fade it out), a stray strip (crop), brown or clashing grass (recolour).
