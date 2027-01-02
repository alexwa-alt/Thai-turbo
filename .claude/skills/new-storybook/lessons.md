# Lessons from building tales

## How to make an effective tale (start here)

From 1A2 and 2B2.

**Do**

1. Ask all open questions before any work, numbered, with a suggestion for each, so one reply settles them.
2. Approve in small steps on one link: anchors, one moving character, one page, then the book.
3. Before building, agree the **screen** (which phone and app), the **level**, and a short storyboard of the **opening and ending**. Write every line, narration included, to [that level](SKILL.md#language-for-the-level) from the first draft, with 5 to 10 warm-up words for what the reader won’t know.
4. Make the story clear without pictures moving: introduce each character, say what happens and whether it worked, and say why it ends that way.
5. Give each story one or two moments of wonder that come from its plot and its material. Use sound and effects where the story asks, not everywhere.
6. Use code for movement and light, and generated pictures for art. Keep the source pictures in the repository.
7. Look at every page yourself at the reader’s screen shape, close up, before saying it is done. Then say what was not tested.

**What went wrong on 2B2, and what to do instead**

| What happened | Do instead |
|---|---|
| Built for a browser-shaped screen. In the Claude iPhone app the page is far wider and sits under the app’s bar; centring took several rounds | Ask for a screenshot from the reader’s phone with page one, and test that shape ([paper theatre guide](../../../docs/stories/paper-theatre-guide.md#scenes-and-screens)) |
| Said a screen fix was done from a simulated screen, and it did not look done | Say what was simulated. Measure the reader’s screenshot against the page |
| The dialogue was written first and simplified at the end (18 of 33 lines changed) | Write to the level from the start: a small set of words used again and again, one pattern at a time |
| A male giant spoke as ฉัน | Check each speaker’s gender and particles before writing |
| Heads sat on top of bodies and the axe floated in the fingers; the owner saw it first | Check joints and grips on enlarged screenshots |
| Opening and ending were rebuilt several times (flat pop-up, wall of scenes, pan, confetti) | Storyboard them and get a yes; prefer one calm idea that belongs to the story |
| The pop-up crashed a phone | Budget picture memory before adding layers or 3D |
| Thunder on nearly every page; rain drowned everything | Sound is sparing and quiet by default, and unheard until someone listens |
| Movement that a desktop browser drew well failed on iPhone | Draw clipped or folding things on a canvas; ask the owner to try animations early |

## From 4C1 (watercolour and ink, ordered by batch)

The pictures, prompt by prompt: [watercolour-ink-guide.md](../../../docs/stories/watercolour-ink-guide.md).

### Went well

- The owner called the story and art great on the first full build. Anchors, then pages 1 to 3 as a demo, then the rest.
- Iterating the tale as a standalone artifact, one piece of feedback at a time.
- Building with stand-ins drawn in code while a batch job ran (`placeholders()` in `4C1/build.py`).
- A small separate demo artifact of numbered effects (W1, W3…) to choose from before any went in the book; a document of ideas with codes, struck through as they were used.
- Giving an honest view of the owner’s ideas (what improves, what costs) before building. They asked for it and used it.
- A mystery told with one object (a red sweet, the only colour in the past).

### Went poorly

- **Money spent before asking.** Ask before every paid request, retries included.
- Plot holes found late: how she identifies the old man, why he never asked about the tin, why nothing happens at the old pier, a line that made a side character sound like one of the lovers. Before ordering art, read the story as a stranger and ask of each page “how does she know that?” and “why would they say that?”.
- Rare words in a level 4 story, replaced after it was written.
- The narrator’s lines did not show she was the one speaking until her face was put on them.
- A clumsy line stating the twist (“I’ve only just learned it’s two men”). The pictures had already shown it.
- Word boxes that overlapped each other and hid some.
- Effects that looked like faults: a freeze, a flood to white before a picture, sweets fading where everything else washed, a letter that grew sideways.
- A last page that appeared before the one before had gone, on a slow transition.
- Wide lines of cut-out art that looked too thin or too photographic beside the paintings.

### Tips

- One change, one screenshot of the moment itself (set the time with `window.seek`), then send. Check the script parses first (`node --check`): one duplicated name blanks the page.
- Audit gender words (ผม, ครับ, ค่ะ, คะ, ฉัน) across the whole story before calling it done.
- When the owner asks “can you check X”, look first and say what you see before changing it.
- Brush lettering that writes itself needs pen paths traced over the finished art (`cut_title.py`). A wipe across the word did not look like writing.

### Earlier notes

- Attach a picture of every recurring **place** as well as every person. Two ferry scenes ordered without one came back as a different boat.
- An ink "memory" version of a finished watercolour, made by editing it, lines up with the original, so one can bloom over the other.
- "Flat magenta" is often darker than `#FF00FF`: measure the background before cutting (`4C1/build.py`).
- A 16:9 picture shown 21:9 loses about a quarter of its height. Order 21:9 when the page is wide.
- Keep the bottom left calm in the prompt, or the words cover the thing that matters.

## From 1A2

## Worked

- Asking before starting, then one exemplar story rather than a general system.
- Offering art styles to choose between before writing the whole story.
- The owner trying a detailed prompt in the Gemini app first: it showed the quality gap at once.
- Splitting every scene into separate pictures, cut out in code.
- One page first, tuned with the owner, then the rest. "Feel free to take creative licence" after that produced transitions the owner called perfect.
- Character references cropped tight: all 15 later pictures were right first time (the first batch needed 6 redos).
- Contact sheets and screenshots at every step: they caught the frown on a happy page, the straight edges, the tiles.
- Logging every request with its model and cost.

## Transitions, two passes

- The first pass of six ideas moved correctly but was judged flat and crude. The second added light, depth, texture, particles, a camera, the subject's reaction and a wonder moment felt by the viewer: "stunningly beautiful". Go straight to that standard ([wonder.md](wonder.md)).
- The owner's one example ("eyes adjusting to the light") was a model for all six, not a fix for one.
- A fresh agent, given only these files, built a good lightning transition (2B2). It was slowed by figures, a clash between flat mural style and painted lighting, and hidden slow moments; wonder.md now covers these.
- Code drawing lost to Gemini for still illustration, but with light and atmosphere it carries transitions well.

## Did not work

- **Code-drawn art**: charming but simple. Generated art was "clearly better". Use code for movement, Gemini for pictures.
- **Redrawing a look the owner liked.** A repaint of the watercolour was rejected in favour of the earlier version. Change only what was asked.
- **Claiming influence from a document's text alone.** The first mock-ups had not looked at its pictures, and the owner asked which artists they referenced.
- A first set of flat pictures could not be animated. Plan the layers before prompting.
- The first paint-in (a plain brush wipe).
- Ways of holding the key: a network secret accepted the key but could not return pictures; the free tier allows no pictures; prepaid credit ran out mid-trial. Test the key with one request before planning a session round it.
- Words like "hear it again" with no sound installed led the owner to ask where the sounds were.
- Work kept only in the temporary folder. Scripts and prompts now go in the repository. Keep source sheets too, as WebP in `story-assets/<set>/_sheets/`, because the cutting scripts need them.

## Paper theatre puppets (2B2)

- One parts sheet (pieces on flat magenta, no pins drawn) cuts cleanly; draw the pins in code. Say that every bare skin piece is the same colour, or a torso can come out a different colour.
- Put the head behind the body and cut off the body's bare neck stub, so the neck tucks into the collar. The owner saw heads laid on top straight away.
- Heads drawn for a parts sheet come out large: scale them to about 0.9.
- A bent arm swung from the shoulder looks unnatural; give it an elbow. Check which way the body faces, not only the face.
- A flat card shape (a cloud) reads as backing card until a second, different layer is glued on it.
- Title card: silhouettes only during lightning; no plain black anywhere, or it looks unloaded. Clear the whole canvas each frame, or pieces leave copies outside the picture on tall screens.

- After a first read-through the owner could not tell what happened. Write narrator lines that introduce each character before saying what they do, say whether a throw hits, and say why the ending matters. A book with only dialogue and actions is not enough.
- Anything thrown should travel back to the hand that threw it, from the hand on the side facing the target.
- Finish with an end card that links back to Tales.
- Show who is speaking with a small round portrait, as in 1A2, not a name.
- Put the portrait inside the text box and let the box fit its words. With two characters, give each speaker the top corner on their own side.
- Weather that explains a line (distant thunder) is several small layered clouds with fine, fast, scattered rain, and it shrinks away as the reader walks on. Never cut it off at a scene change.
- Use the app's own fonts from `game/fonts/`, put inside the one-file book (`trials/storybook/2B2/build.py`): Mali for romanised Thai, English and buttons, Charm for titles, Noto Sans Thai Looped for story lines.
- Dialogue boxes are objects, one per speaker, with their own way in and out (`trials/storybook/2B2/boxes.js`): the text stays real text and copies of the box do the moving. Give a fan or other odd shape its own layout.
- A 2 by 3 sheet of blank paper objects on magenta made all the box art in one first-try request. Rice ages and frogs came first try on a 4 by 2 sheet.
- A lightning moment in the medium's own materials (gold leaf on black lacquer) is drawn by rendering the scene without its sky to a spare canvas and tinting it.
- Size each dialogue box from its words and the clear middle of its art (`SAFE` in `boxes.js`), and keep ornaments off that middle. Check all the boxes on one contact sheet.
- A lightning moment wants one bright rise: gold outlines from a difference of the picture with a shifted copy, a bloom, rays, then moving bands of shine. Keep the resting gold darker than you think.
- Give the ending an event, then the end card. The wall of scenes first tried was replaced by the pop-up curtain call below.
- Any gesture the reader would not guess, such as a swipe, needs a small hint on screen until they first use it.
- Preload every font weight the text boxes use before measuring them.
- Text boxes must keep off every face: work out where the faces will be once the pose lands, and check every line at several window shapes.
- A card that bends or folds while it arrives should be painted to a bitmap with its words first, or some browsers show it blank until it stops.
- Curtain calls: measure feet from the painted pixels, stand the cast on the floor boards, and put the main characters in front.
- A character who breaks the picture (a tear, a slash) should be seen doing it.
- A layer that scrolls must be tiled from where the camera is, not from zero, or it runs out after other motion has slid it.
- A pop-up should be built from the story's own paper pieces standing up one by one. A single picture of a stage rising out of a book reads as a flat image, and the owner rejected it.
- A character breaking in through the page must be hidden until the cut exists, then visibly climb out.
- Scenery left behind in a chase must move faster than the characters and leave the picture, with new pieces arriving.
- Let chases play themselves; the owner preferred that to a swipe control.
- Darkening the story gradually makes a later light effect and a lamp at bedtime make sense.
- Leave out scenery that does no narrative work, such as a moon that appears for one scene only.
- A held object lies across the fist at a right angle to the forearm, drawn behind the hand, with its butt showing below.
- Check each character's gender before writing their lines (a male speaker says ผม phǒm), and check romanisation against SPELLING in `game/words.js`.

## Cost of 1A2

29 pictures, about US$3.90, plus a few early requests that may have been billed. 22 are in the book. See `trials/storybook/api-usage.md`.

## Not yet verified

The Thai (native speaker); sound (the owner has heard 2B2 on a phone and asked for less; the changes are unheard); reading aloud and recording (the original aim of the feature, not built).

## Pop-up openings (2B2)

A flat picture dropped onto a book drawn in perspective was rejected. What was approved (`trials/storybook/2B2/popup.js`):

- Real 3D (CSS): the book is a tilted floor and the scene is cut into torn-edged pieces at different depths.
- The spine must match the way the cover opens. A cover that swings away from the reader needs a crease that runs across.
- Every piece stays inside the pages, stands on its own foot with a glued strip, and rises only after the cover is flat.
- Keep the book visible, and paper under every base, until the real page covers it. Fading to black or lifting pieces off breaks the illusion.
- The push-in is slow, with no side-to-side wobble.
- The ending was changed from a wall of all the scenes (it fought the folding) to a fade to black and the lights coming up on the open book (a pan across showed the flat cut edge of the pop-up scenery), one lead's blaze of light that reveals the cast, bows, and the book folding shut. In software browsers it draws only a few frames a second, so check it by setting the time, not by waiting.
- The first pop-up crashed a phone. Draw pieces no bigger than the screen can show and trim them to their art, size the 3D stage in screen pixels rather than scaling a large one down, free the pieces while the book is read, and avoid masks and per-frame filters over 3D.
- The owner wants thunder only where the story calls for it. Do not put a sound on every page turn or flash.
- The Claude iPhone app keeps its own bar above an artifact when the phone rotates, which pushes a landscape story off-centre. With rotation lock on, a page that turns itself a quarter in portrait fills the screen better: turn `body` with CSS and measure with the helpers at the top of `trials/storybook/2B2/boxes.js`.
