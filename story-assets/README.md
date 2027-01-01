# Story picture library

Pictures that other stories may reuse. One folder per **style set** (pictures that visibly belong together), named `<family>-<look>`. The family is W watercolour, M temple mural, P shadow puppet, N living nature or T paper theatre (paper puppets). `catalogue.json` tags every picture.

All five are approved art styles. What each looks like is set out in the [story style guide](../docs/stories/story-style-guide.md#the-five-story-looks). P and T are both puppets but separate families: shadow puppets are black cut-outs on a lit screen, and paper theatre is painted card pieces pinned together. There is no T set yet.

## Rules

1. **Never use a picture from another family.** It will clash.
2. Within a family, a set may be reused only if it matches the new story's approved anchor picture side by side. Watercolour covers looks as different as soft wash and ink wash; if it clashes, leave it out.
3. `reuse` says how far a picture may travel:
   - `free`: plants, objects, buildings. Use wherever they fit.
   - `extra`: animals. A background or minor part only, never another story's lead.
   - `sparing`: backgrounds. Readers recognise them; prefer a new one, or reuse for a deliberate link between stories.
4. Lead characters are not kept here (1A2's calf and Mum stay with their story). A sequel can take them from that story's folder.
5. **Tell the owner about every reuse**, shown beside the new story's anchor, and wait for their yes. See the skill's "Always declare reuse".
6. A story copies what it uses into its own folder, so changing the library never changes a finished book.

## Use

    python3 story-assets/assets.py find W grass --sheet /tmp/sheet.png
    python3 story-assets/assets.py add W-softwash water-jar prop free any 1A3 "clay water jar" "home village" jar.webp
    python3 story-assets/assets.py used W-softwash/sugar-palm 1A3
    python3 story-assets/assets.py check

Ask for new props one at a time on flat magenta, so they can be cut out and kept here.
