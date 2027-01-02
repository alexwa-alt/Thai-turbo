# Story picture library

Pictures that other stories may reuse. One folder per **style set** (pictures that visibly belong together), named `<family>-<look>`. The family is W watercolour, M temple mural, P shadow puppet, N living nature or T paper theatre (paper puppets). `catalogue.json` tags every picture.

All five are approved art styles. What each looks like is set out in the [story style guide](../docs/stories/story-style-guide.md#the-five-story-looks). P and T are both puppets but separate families: shadow puppets are black cut-outs on a lit screen, and paper theatre is painted card pieces pinned together. The T set is `T-papercard`, made for 2B2. Its `_sheets/` folder keeps the source pictures, which `assets.py` leaves alone.

`W-riverside` (present day) and `W-inkred` (memories) were made for 4C1. The owner agreed both looks before the pictures were made and liked the finished book. Their `_sheets/` folders keep every 4C1 source picture, leads included. Besides the painted places and props they hold pieces made in code (`sweet-wrapper`, `wash-basket`, `handmade-paper`), pieces cut from finished pages (`wash-sweet`, `passenger-boat`) and “The End” in brush lettering, Thai and English, with the order the brush writes it. Pages painted as one flat picture are left out, so two stories don’t share a recognisable scene.

## Rules

1. **Never use a picture from another family.** It will clash.
2. Within a family, a set may be reused only if it matches the new story's approved anchor picture side by side. Watercolour covers looks as different as soft wash and ink wash; if it clashes, leave it out.
3. `reuse` says how far a picture may travel:
   - `free`: plants, objects, buildings. Use wherever they fit.
   - `extra`: animals. A background or minor part only, never another story's lead.
   - `sparing`: backgrounds. Readers recognise them; prefer a new one, or reuse for a deliberate link between stories.
4. Lead characters are not normally kept here (1A2's calf and Mum stay with their story). The exception is 2B2: the owner asked for every paid picture to be kept, so Mekhala and Ramasun are in `T-papercard`, marked `sparing`, for a sequel only. The 4C1 cast is kept the same way in `W-riverside` and `W-inkred`.
5. **Tell the owner about every reuse**, shown beside the new story's anchor, and wait for their yes. See the skill's "Always declare reuse".
6. A story copies what it uses into its own folder, so changing the library never changes a finished book.

## Use

    python3 story-assets/assets.py find W grass --sheet /tmp/sheet.png
    python3 story-assets/assets.py add W-softwash water-jar prop free any 1A3 "clay water jar" "home village" jar.webp
    python3 story-assets/assets.py used W-softwash/sugar-palm 1A3
    python3 story-assets/assets.py check

Ask for new props one at a time on flat magenta, so they can be cut out and kept here.
