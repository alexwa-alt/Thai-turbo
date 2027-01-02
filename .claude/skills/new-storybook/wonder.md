# Making a transition wondrous

Read this before writing any transition or animation. The owner's verdicts on the same six ideas: first pass "all fall a bit flat... a bit crude"; second pass "stunningly beautiful". The ideas did not change. This is what did.

See it: `trials/storybook/transitions/index.html` (published privately as "Storybook transition demos"). Its drawing tools are in `trials/storybook/transitions/fx.js`; use them, do not rewrite them.

## The bar

A transition is a short scene with a feeling in it, not a change of picture. Aim for the reader to *experience* what the character does: dazzled, underwater, remembering. The owner asked for "that storybook sense of wonder" and "a bit more sparkle". Do not show a first pass that only moves shapes correctly.

## Just a transition demo?

If asked only for a transition or animation demo, not a story: skip the story stages and owner approvals in SKILL.md, spend nothing on pictures, and follow this file. Read the brief and check `docs/stories/story-register.md` so the idea is new. Build a page beside a copy of `fx.js`, look at it, then deliver it privately.

## When the art style says "flat"

The story's art style decides **how things are drawn**; this file decides **what happens**. A mural, shadow puppet or woodcut keeps its flat shapes, its outlines and its lack of shading. Do not add side lighting, soft shadows or depth blur to it. Get the wonder from events that suit the medium: the lightning turns the whole mural into gold-on-black lacquer for a few seconds; a shadow theatre's lamp moves. The reader's own experience (dazzle, blink), particles, camera and the subject's reaction work in any style. The table below is for painted looks.

## Method, in order

1. **Name the feeling and the one wonder moment** in a sentence. "He has never seen daylight: we are blinded, then the world comes into focus."
2. **Storyboard in beats** with times, 10–16 s: quiet life → a small warning → anticipation → the change → the peak (the wonder moment) → an after-life that keeps moving. The peak never comes before a warning (two knocks and cracks of light before the shell lifts).
3. **Make both pictures good while still.** Screenshot the start and end before animating. If a frozen frame looks flat, motion will not save it.
4. **Light it.** Decide where light comes from and let the change be a change of light where possible.
5. **Add three speeds of life**: slow (camera, clouds), medium (subject, water), fast and tiny (sparks, fireflies, ripples).
6. **Put the subject's reaction in**: eyes follow, widen or blink; a creature wakes; a head turns to look at the reader.
7. **Finish every frame** with `finish()` (grain and soft dark edges).
8. **Look at contact sheets** at the start, the middle of each beat and the end (`shots.js`). Fix, look again. Expect two rounds after the first full build.

## What turned flat into beautiful

| Flat (first pass) | Beautiful (second pass) | Tool |
|---|---|---|
| One flat colour per shape | gradients lit from one side, a highlight, a contact shadow | `lin`, `rad`, soft oval under feet |
| Smooth shapes | hundreds of small translucent strokes, leaves drawn blade by blade | `dabs`, `wash`, `leaf`, `palm` |
| Background and subject | 3–6 layers: sky, far (pale, hazy), middle, near (dark), foreground, moving at different rates | prerender with `make`, then `cam` |
| Fade or wipe | the world's own light or matter makes the change: lamps die, water climbs, light spreads | |
| Darkness as a see-through black layer | a light map multiplied over the scene, or a dark veil with soft holes; then warm glows added on top | `light(..., 'destination-out')`, `'multiply'`, `'lighter'` |
| Lamps as yellow ovals | layered flame shapes, halo, flicker; smoke and embers when it dies | `light`, `bezierCurveTo` |
| Empty air | dust, fireflies, stars that twinkle, petals, bubbles, sparks | `fireflies`, `stars`, `sparkle` |
| Water as a coloured band | mirror image with ripples, bright crest line, things bobbing, shafts and nets of light below | `mirror` |
| Camera still | slow push or pull the whole time, a bigger move at the peak | `cam` |
| Linear motion | eased, arcing, with overshoot or bob; nothing starts or stops dead | `ease`, `span`, `pulse` |
| Effect happens to the picture | effect happens to the **viewer**: eyes adjusting, blinking, droplets on the lens | `blurred`, `bloom` |

## The six, beat by beat

Function names are in `transitions/index.html`. Copy the technique, not the scene: the owner wants each story to feel its own.

**Lamps out** (`goodnight`, 1A3). Each lamp flares down, smoke curls, embers fall, the gecko scurries, the cat falls asleep. Light map: a multiplied layer whose base colour slides from warm to deep blue, with a warm pool per burning lamp. As lamps die, moonbeams (`'lighter'` gradient quadrilaterals) and dust appear: **darkness brings something new**. Then `view()` grows the window to fill the screen. It is **one picture**, drawn in screen coordinates and clipped to a rectangle that interpolates from window to full screen. Crossfading a small window scene into a big one gave two moons.

**Lifted shell** (`shellT`, 1B1). Knocks shake the shell, dust falls, jagged cracks glow and throw shafts of light. The shell swings up with light flooding under the rim. Then the eyes adjust: copy the frame to `snap`, lay its blurred copy (plus two offset ghosts) over it, add `bloom`, a cream white-out that fades with a power curve, lens flares, and **two blinks** drawn as curved eyelids. Focus returns over about 3 s while the camera pulls back from 2.15× to 1×. Peak white is meant to be almost total.

**Lantern light** (`lanternT`, 2A3). Shadow theatre: woven screen, black cut-outs with punched holes showing the glow, jointed parts. A near-black veil has soft holes punched round the lantern. Each creature **wakes** when lit (head rises, ears, eyes open), sparks burst, and it keeps a little light. The lantern travels on arcs and leaves a spark trail. Finale: darkness lifts and 64 lanterns of three sizes rise. A payoff bigger than anything before it.

**Rising flood** (`floodT`, 4A3). Lit shopfronts, rain, ripple rings, wet-road reflections. The waterline is three added sine waves; above it the dry street, below it an underwater world drawn separately (tint, light shafts, caustic lines, weed, coral, fish, bubbles, motes). A band under the surface mirrors the street; things float on the crest. When the water passes the top, droplets run down the "lens". Then the naga turns, looks at the reader, blinks, and its jewel lights.

**Folding letter** (`letterT`, 4C1). The page shrinks onto a dark table with a shadow and fireflies, so it reads as an object. Each third folds in **50 strips that widen as they come forward** (false perspective), with shading that follows the angle, a lit edge and a cast shadow. The paper back has grain. A wax seal pops on, the packet lifts, tilts and turns over, the seal breaks in a burst of sparks. The memory **draws itself in ink**, then colour spreads from the important places, then it comes alive: reflections, petals, birds.

**Canal underneath** (`canalT`, 5C2). Both cities are full of life before they meet (neon, headlights, wet reflections). The pointing hand sends rings; an irregular, breathing circle opens on the old canal, edged by three widths of additive light, outer echo rings and sparks. The old window lights **lift off as fireflies**, so the new world is made from the old one.

## People, faces and patterns

Most of the time goes here, and the library has little help. What has worked:

- A limb is one smooth tapered outline through shoulder, elbow and wrist points, not separate ovals.
- A hand is a single closed shape with the fingers drawn into its edge; turn and mirror it as needed.
- Patterned cloth: clip to the garment's outline, then repeat a small motif.
- A face needs eyes that can widen, shut and look. One highlight dot in each eye.
- Draw each figure as a function with options (`dazzled`, `smile`), so reactions are a number that changes.
- Check figures on a full-size picture, not the thumbnails.

## Flashing and reduced motion

- **Never more than three flashes in any one second**, and prefer one. Ramp a white-out up over at least 0.1 s and fade it slowly. Flashing can trigger seizures; tell the owner when a story has a bright flash.
- If the device asks for reduced motion (`matchMedia('(prefers-reduced-motion:reduce)')`), show a still of the finished scene and play only when tapped.

## The kit (`fx.js`)

The page needs `<canvas id="c" width="1280" height="600">` before `<script src="fx.js">`. Colours for light are `'r,g,b'` strings; other colours are ordinary CSS. `X` is the screen; `g` is any canvas. Each function is listed at the top of the file. When you publish the page as an artifact, publish `fx.js` with it.

## Speed

Aim for under 25 ms a frame on the build machine, **including the worst moment**. Costly: hundreds of `dabs`, `leaf` or `palm` calls, full-screen gradients, several full-screen blends, redrawing figures' patterns. Paint anything that holds still once with `make()` (palms included; to sway one, draw its picture tilted). Cheap: `light()`, `drawImage` of a prepared layer.

## Traps

- `ctx.filter` (built-in blur) is not reliable on iPhones. Use `blurred()`.
- Reflections cut in tall slices with large waves look like broken pixels. `mirror()` uses 3 px slices and small waves; keep it so.
- Stacked triangles for a temple read as Christmas trees. Use `chedi()`.
- `light()` adds light; on a pale picture it washes out. Pass `'source-over'` for mist and cloud.
- Effects drawn in the wrong order leak across the change (lamp smoke over the night sky). Fade each old effect out before the peak.
- Make every frame depend only on the time `T` (seeded `rnd`, never `Math.random`). Then replay, screenshots and `seek` all work.
- Paint still layers once with `make()`; per frame only move and add. Real phones are untested: say so.

## Skeleton

```js
const back=make(g=>{ /* still painting, once */ });
function scene(T){                       // T = seconds since the start
  const change=span(T,4,7), wonder=pulse(T,6,7,9,10);
  X.save(); cam(1.05-.05*span(T,0,12));  // slow camera
  X.drawImage(back,0,0); /* subject, reaction, the change, particles */
  X.restore(); finish(.45);
}
window.seek=(i,t)=>...; window.render=t=>...;   // needed by shots.js; copy the player from index.html
```

Check with (`full` as a fourth word saves each moment at full size too):

    NODE_PATH=$(npm root -g) node trials/storybook/transitions/shots.js page.html '[[0,[1,4,5.5,7,11]]]' /tmp/shots

## With painted artwork

These demos are drawn entirely in code, to prove movement and atmosphere. For a finished book, the plan is Gemini pictures (see pictures.md) with this light, water and particle work over them, each moving part a separate picture. That combination has not been tried yet: build one page and get the owner's verdict first.

## What worked in 2B2 (paper theatre)

- Darken the story page by page, so that lightning, a lamp and gold light have something to stand against.
- Let the character’s own object carry the wonder: her crystal makes the lightning, ends the night and lights the curtain call. This replaced generic confetti.
- A held glow with an occasional strong pulse reads better than constant sparkle.
- Go through black between two places built differently, rather than sliding one across to the other.

## What worked and failed in 4C1 (watercolour and ink)

The working book is `trials/storybook/4C1/book.src.html`; the function names below are in it.

### Liked or approved

- **Offer effects as a numbered demo first.** A small separate page (`demo.py`) let the owner try each one and choose. Only the chosen ones went into the book (the opening, the sunset and the tear).
- **One page turn for the whole book:** a wash of the next painting spreading over the last (`washBlooms`). When something left the screen by a plain fade instead, the owner asked for the wash. A milder wash served a small change within one scene (the old man sitting down).
- **Writing that writes itself,** stroke by stroke along traced pen paths (`cut_title.py`), brisk, with an inky brush edge. A wipe across the words did not look like writing.
- **Evening falling across the later pages** (`sunset`, `dusk`), drawn over daylight paintings for free. It was asked to be bold.
- **A tear on a letter:** small, two drops, after about 2.5 seconds’ pause.
- **A story that ends where it began:** the last picture goes back into the opening envelope, and the brush writes “The End” on it.
- **A camera flash at the peak:** light gathers in the object, one flash, the moment is held, then the view pulls back.
- **Words as objects from the story** (ferry tickets), scattered at angles and slightly overlapping, rather than a tidy grid.

### Failed, and what fixed it

| Tried | Verdict | Fix |
|---|---|---|
| A freeze-frame on the tin | Looked like a glitch | Replaced with movement that has a beginning and end |
| A letter folding with flat strips | Hinge seemed to spring out; folded strip too thin | One side fold, true perspective, shading and a cast shadow (`card`) |
| Paper widening as it opened | Seemed to grow by magic | Keep its size and move the camera in until it fills the screen |
| Flood to white, then a picture appears | Did not read | The flash holds the picture that is already there |
| A gold glow that paused most of the way until the next tap | Looked stuck | Let an effect finish within the line that starts it |
| A sun drawn over the sky | It passed in front of the houses | Cut a mask of the skyline (`landMask`) |
| Small points of light on a painting | The owner could not tell what they were | Anything added must read as a thing in the scene, or go |
| A code-drawn sweet wrapper that moved | Stood out and seemed to vibrate | Smaller, still, blended into the paint (multiply, no shadow). Better: put it in the painting |
| Code-drawn or photo-like props beside paintings | Did not match | Cut the object out of a finished painting (`make_sweet.py`) |
| The next page’s items appearing during the page turn | Read as a bug | Show them only once the wash has finished |

### Building animation in code

- Nothing that belongs to a line moves before the reader taps for it (`HOLD` and `span` in the book).
- Make every frame depend on the time alone, then use `window.seek(page,T)` to screenshot the start, middle and end of each effect. Clear `window.still` before testing a page turn, or the turn never shows.
- Run `node --check` on the page’s script after every edit.
- Clipping page elements with a CSS `path()` (used to wash away the word tickets) has not been tried on an iPhone.
