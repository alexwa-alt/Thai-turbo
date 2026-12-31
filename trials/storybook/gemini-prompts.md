# Gemini prompts: watercolour layers for animation

Gemini returns flat pictures, not layers, so each moving thing is made as its own picture and cut out in software.

1. Run the three FRAME prompts (aspect 16:9). Attach the matching code-drawn PNG too if you want the same layout. These are the side-by-side comparison and the style reference.
2. Run each ELEMENT prompt in turn, attaching the image named under "ATTACH".
3. Save each result under the name in its heading and send them all back. Sun, moon, fireflies, ripples and splashes are drawn in code.

# Part 1: whole frames

## FRAME 1: MORNING

```text
TASK: Generate one finished illustration for a children's read-aloud picture book. Single image, not a layout, not a mock-up.
ASPECT: 16:9 landscape, highest resolution available.

MEDIUM AND TECHNIQUE (highest priority):
- Traditional hand-painted transparent watercolour on warm cream cold-press paper (paper colour #F7F2E5), scanned flat.
- Visible paper grain and pigment granulation. Wet-on-wet soft blooms inside washes, darker pooled rims at wash edges, mottled uneven pigment density, occasional backrun.
- Washes stop short of the image border and dissolve irregularly into bare paper (paper-white vignette on all four sides). Generous negative space.
- Characters and key objects drawn with a loose, broken, warm dark-brown brush line (#4A372B) that swells and thins and does not always close. Colour sits slightly off the line in places.
- Background painted as wash only, with no outlines. Foreground grass painted as individual long tapering brush strokes.
- Calm, gentle, hand-made feeling. Limited, soft palette: sage and olive greens, pale blue-grey, straw yellow, warm orange, soft slate grey-violet, earth brown.
- NOT: vector art, flat cut-paper shapes, 3D render, photorealism, anime cel shading, airbrush gradients, glossy digital painting, heavy black outlines.

CHARACTERS (keep these exact identities):
- CALF: a very young Thai water buffalo calf. Soft slate grey-violet hide (#8D8793). Large rounded head, big head-to-body ratio. Two short, curved, warm-brown horn buds. Two large leaf-shaped ears held out sideways with dusty-pink insides. Small tuft of three hairs between the horns. Broad pale pink-beige muzzle with two round nostrils. Small round black eyes with one white catch-light each, set wide apart. Faint coral blush under each eye. Short sturdy legs with slightly wider hooves. Thin tail with a dark tuft. No clothes, no collar, no accessories.
- MOTHER: an adult water buffalo, earthy brown-grey hide, very long wide crescent horns in pale horn colour, gentle small eyes. She is submerged in a mud pool: only her horns, ears, head down to the muzzle, and the low hump of her back are above the mud. Her colour is close to the mud so she is easy to overlook, but clearly discoverable on a second look.

COMPOSITION (percentages are of image width x, and height y from the top):
- Time: early morning. Flat Thai rice paddies.
- Sun: solid soft-orange disc at x72 y31, about 9% of image width across, inside a much larger, very pale yellow circular wash.
- Sky: mostly bare paper, with one thin, pale blue-grey horizontal wash across the upper area.
- Distance: a low range of pale blue-grey-green hills, one soft peak near x40, ridge between y42 and y55.
- Middle: horizontal bands of paddy field in alternating sage, straw yellow and olive, from y52 to y70.
- Trees: two slender sugar palms on the right (x78 and x84), crowns around y35; one smaller sugar palm on the left at x17, crown at y40.
- Mother in mud pool: centred x25 y65, pool about 20% of image width, small grass tufts in front of its edges.
- Calf: the focal point, standing, head turned to face the viewer, body seen side-on extending to the right. Head centred x54 y55, rump at x71, hooves at y82. Expression: newly awake, small curious smile. Long grass covers the lower part of its legs.
- Foreground: a soft olive-green meadow wash, tall grass clumps in the bottom-left and bottom-right corners, a few tiny coral and yellow flower dots.

CONSTRAINTS:
- Leave the region x10-x45, y8-y28 quiet and very light (bare paper): text is added later.
- NO text, letters, numbers, speech bubbles, signature, watermark, frame or border.
- Keep all characters inside the central area x13-x87, y10-y88 (edges may be cropped on some screens).
- Exactly one calf and exactly one adult buffalo. No people, no other animals.
```

## FRAME 2: THE DUCK

```text
TASK: Generate one finished illustration for a children's read-aloud picture book. Single image, not a layout, not a mock-up.
ASPECT: 16:9 landscape, highest resolution available.

MEDIUM AND TECHNIQUE (highest priority):
- Traditional hand-painted transparent watercolour on warm cream cold-press paper (paper colour #F7F2E5), scanned flat.
- Visible paper grain and pigment granulation. Wet-on-wet soft blooms inside washes, darker pooled rims at wash edges, mottled uneven pigment density.
- Washes stop short of the image border and dissolve irregularly into bare paper. Generous negative space.
- Characters drawn with a loose, broken, warm dark-brown brush line (#4A372B) that swells and thins. Background is wash only, no outlines. Grass painted as individual long tapering strokes.
- Calm, gentle, hand-made feeling. Soft palette: sage and olive greens, pale blue-grey, soft teal water, straw yellow, cream, warm orange, slate grey-violet, earth brown.
- NOT: vector art, flat cut-paper shapes, 3D render, photorealism, anime cel shading, airbrush gradients, glossy digital painting, heavy black outlines.

CHARACTERS (keep these exact identities):
- CALF: a very young Thai water buffalo calf. Soft slate grey-violet hide (#8D8793). Large rounded head. Two short curved warm-brown horn buds. Two large leaf-shaped ears held out sideways with dusty-pink insides. Small three-hair tuft between the horns. Broad pale pink-beige muzzle with two round nostrils. Small round black eyes with white catch-lights. Faint coral blush. Short sturdy legs. Thin tail with dark tuft. No accessories.
- DUCK: a plump adult farm duck, creamy off-white with a pale tan wing, rounded orange bill, small black eye. Friendly, attentive.
- MOTHER: adult water buffalo, earthy brown-grey, very long wide crescent horns, submerged in a distant mud pool with only horns, head and back hump visible. Small and easy to overlook.

COMPOSITION (percentages of width x and height y from the top):
- Time: morning. Rice paddies beside a small pond.
- Sky mostly bare paper with a pale blue-grey wash. Pale hills with ridge around y40-y48. Bands of sage and straw paddy to y55.
- Two slender sugar palms on the right, x81 and x86, crowns around y33.
- Mother in mud pool: small, centred x23 y54.
- Pond: irregular soft teal-blue wash filling the lower left, x9-x56, y58-y97, deeper teal in its middle, with thin strokes of bare paper as glints.
- Duck: floating in the pond, body centred x32 y72, facing right toward the calf, two or three thin brown ripple curves under it.
- Three round green lily pads near the pond's edges; one small pink lotus on the pad at x23 y86.
- Calf: standing on a grassy bank on the right, head turned toward the viewer and slightly toward the duck, body extending right. Head centred x61 y55, hooves at y80. Hopeful, asking expression.
- Grass clumps at the far left edge, between pond and bank at x55, and in the bottom-right corner.

CONSTRAINTS:
- Leave the region x10-x46, y8-y34 quiet and very light: text is added later.
- NO text, letters, numbers, speech bubbles, signature, watermark, frame or border.
- Keep all characters inside x13-x87, y10-y88.
- Exactly one calf, one duck and one adult buffalo. No people.
```

## FRAME 3: DUSK

```text
TASK: Generate one finished illustration for a children's read-aloud picture book. Single image, not a layout, not a mock-up.
ASPECT: 16:9 landscape, highest resolution available.

MEDIUM AND TECHNIQUE (highest priority):
- Traditional hand-painted transparent watercolour on warm cream cold-press paper (paper colour #F7F2E5), scanned flat.
- Large wet-on-wet sky washes with soft blooms, granulation and uneven density; darker pooled rims. Washes end irregularly before the image border, leaving a ragged margin of bare paper.
- Characters drawn with a loose, broken, warm dark-brown brush line (#4A372B). Background is wash only, no outlines.
- Mood: quiet, tender, a little lonely but safe. Never frightening, never black.
- Palette: dusty violet-blue (#6F6AA8), coral (#E9896B), amber (#F5BD5E), deep blue-violet hills, muted olive-grey ground, slate grey-violet calf, warm pale-yellow light points.
- NOT: vector art, flat cut-paper shapes, 3D render, photorealism, anime cel shading, neon glow, lens flare, heavy black outlines.

CHARACTERS (keep these exact identities):
- CALF: a very young Thai water buffalo calf. Soft slate grey-violet hide. Large rounded head. Two short curved warm-brown horn buds. Two large leaf-shaped ears with dusty-pink insides. Small three-hair tuft. Broad pale pink-beige muzzle with two round nostrils. No accessories.
- MOTHER: adult water buffalo, earthy brown-grey, very long wide crescent horns, submerged in a mud pool with only horns, head and back hump visible, quietly looking toward the calf.

COMPOSITION (percentages of width x and height y from the top):
- Time: dusk. Same rice paddy country.
- Sky in three broad overlapping horizontal washes: violet-blue at the top, coral in the middle, amber just above the horizon.
- Small pale cream full moon with a faint soft halo at x78 y21.
- Low deep blue-violet hills, ridge around y43-y55.
- Ground: bands of muted grey-green and olive-brown washes.
- Two small dark sugar palms on the left at x17 and x22, crowns around y36.
- Mother in mud pool: centred x28 y65, about 20% of image width.
- Calf: lying down with legs folded beneath it, head lowered and facing the viewer, eyes closed in gentle sad arcs, small downturned mouth, ears drooping slightly. Head centred x55 y68, body extending right to x72. A soft darker shadow pool beneath it.
- About 25 tiny fireflies: pale-yellow dots with very soft small halos, scattered over the lower half.
- Grass clumps in both bottom corners and in front of the calf.

CONSTRAINTS:
- Leave the region x10-x42, y8-y28 lighter than its surroundings: dark text is added later.
- NO text, letters, numbers, speech bubbles, signature, watermark, frame or border.
- Keep all characters inside x13-x87, y10-y88.
- Exactly one calf and one adult buffalo. No people, no other animals.
```

# Part 2: elements

## plate-1-morning

ATTACH: FRAME 1 result

```text
OUTPUT: one background layer, 16:9, highest resolution.
EDIT the attached image. Keep the canvas size, framing, horizon and every remaining mark in exactly the same position. Remove the calf, the mother buffalo and mud pool, the sun and its halo, all foreground grass tufts and flowers, and the palm trees. Leave sky wash, hills, paddy bands and meadow. Repaint what would be behind the removed items so that no hole, halo or ghost remains.
STYLE (match the attached reference image exactly): hand-painted transparent watercolour, visible pigment granulation, mottled washes with darker pooled rims; characters and objects drawn with a loose, broken, warm dark-brown brush line (#4A372B); soft limited palette. Not vector, not 3D, not cel shading, not glossy digital paint. No text, signature, watermark, frame or border.
```

## plate-2-duck

ATTACH: FRAME 2 result

```text
OUTPUT: one background layer, 16:9, highest resolution.
EDIT the attached image. Keep the canvas size, framing, horizon and every remaining mark in exactly the same position. Remove the calf, duck, mother buffalo, mud pool, pond, lily pads, lotus, all foreground grass tufts and the palm trees. Leave sky, hills, paddy and the grassy bank. Repaint what would be behind the removed items so that no hole, halo or ghost remains.
STYLE (match the attached reference image exactly): hand-painted transparent watercolour, visible pigment granulation, mottled washes with darker pooled rims; characters and objects drawn with a loose, broken, warm dark-brown brush line (#4A372B); soft limited palette. Not vector, not 3D, not cel shading, not glossy digital paint. No text, signature, watermark, frame or border.
```

## plate-3-dusk

ATTACH: FRAME 3 result

```text
OUTPUT: one background layer, 16:9, highest resolution.
EDIT the attached image. Keep the canvas size, framing, horizon and every remaining mark in exactly the same position. Remove the calf, its shadow, the mother buffalo and mud pool, the moon, every firefly, all foreground grass and the palm trees. Leave the sky washes, hills and ground washes. Repaint what would be behind the removed items so that no hole, halo or ghost remains.
STYLE (match the attached reference image exactly): hand-painted transparent watercolour, visible pigment granulation, mottled washes with darker pooled rims; characters and objects drawn with a loose, broken, warm dark-brown brush line (#4A372B); soft limited palette. Not vector, not 3D, not cel shading, not glossy digital paint. No text, signature, watermark, frame or border.
```

## calf-stand

ATTACH: FRAME 1 result

```text
OUTPUT: one isolated picture-book element for animation. Aspect 1:1, highest resolution.
ELEMENT: the calf from the reference: standing, head turned to the viewer with a small curious smile, head on the left, body side-on to the right, all four hooves fully visible (no grass over them).
STYLE (match the attached reference image exactly): hand-painted transparent watercolour, visible pigment granulation, mottled washes with darker pooled rims; characters and objects drawn with a loose, broken, warm dark-brown brush line (#4A372B); soft limited palette. Not vector, not 3D, not cel shading, not glossy digital paint. No text, signature, watermark, frame or border.
BACKGROUND (critical, used to cut the element out in software): one perfectly flat, uniform, solid magenta (#FF00FF) filling every pixel outside the element. No paper texture, gradient, shadow, ground, glow or reflection on it. No magenta anywhere inside the element. Do NOT draw a transparency checkerboard.
EDGES: a continuous, crisp outer brown line; no soft wash bleeding into the background.
FRAMING: the whole element, uncropped, centred, filling about 80% of the image, margin on all sides.
```

## calf-stand-blink

ATTACH: calf-stand result

```text
OUTPUT: a variant of the attached element for frame-by-frame animation.
EDIT: Close both eyes into two gentle curved lines. Change NOTHING else: same canvas size, same position, same scale, same line, same colours, same flat background colour.
```

## calf-stand-body

ATTACH: calf-stand result

```text
OUTPUT: a variant of the attached element for frame-by-frame animation.
EDIT: Erase the head, ears and horns completely; paint the neck and chest that were hidden behind them. Change NOTHING else: same canvas size, same position, same scale, same line, same colours, same flat background colour.
```

## calf-stand-head

ATTACH: calf-stand result

```text
OUTPUT: a variant of the attached element for frame-by-frame animation.
EDIT: Keep only the head, neck stump, ears and horns; erase the body, legs and tail to the flat background. Change NOTHING else: same canvas size, same position, same scale, same line, same colours, same flat background colour.
```

## calf-lie

ATTACH: FRAME 3 result

```text
OUTPUT: one isolated picture-book element for animation. Aspect 1:1, highest resolution.
ELEMENT: the calf from the reference: lying with legs folded, head lowered facing the viewer, head on the left, eyes closed in sad arcs, small downturned mouth, ears drooping. No shadow, no grass.
STYLE (match the attached reference image exactly): hand-painted transparent watercolour, visible pigment granulation, mottled washes with darker pooled rims; characters and objects drawn with a loose, broken, warm dark-brown brush line (#4A372B); soft limited palette. Not vector, not 3D, not cel shading, not glossy digital paint. No text, signature, watermark, frame or border.
BACKGROUND (critical, used to cut the element out in software): one perfectly flat, uniform, solid magenta (#FF00FF) filling every pixel outside the element. No paper texture, gradient, shadow, ground, glow or reflection on it. No magenta anywhere inside the element. Do NOT draw a transparency checkerboard.
EDGES: a continuous, crisp outer brown line; no soft wash bleeding into the background.
FRAMING: the whole element, uncropped, centred, filling about 80% of the image, margin on all sides.
```

## duck

ATTACH: FRAME 2 result

```text
OUTPUT: one isolated picture-book element for animation. Aspect 1:1, highest resolution.
ELEMENT: the duck from the reference, side view facing right, whole body including the underside, no water and no ripples.
STYLE (match the attached reference image exactly): hand-painted transparent watercolour, visible pigment granulation, mottled washes with darker pooled rims; characters and objects drawn with a loose, broken, warm dark-brown brush line (#4A372B); soft limited palette. Not vector, not 3D, not cel shading, not glossy digital paint. No text, signature, watermark, frame or border.
BACKGROUND (critical, used to cut the element out in software): one perfectly flat, uniform, solid magenta (#FF00FF) filling every pixel outside the element. No paper texture, gradient, shadow, ground, glow or reflection on it. No magenta anywhere inside the element. Do NOT draw a transparency checkerboard.
EDGES: a continuous, crisp outer brown line; no soft wash bleeding into the background.
FRAMING: the whole element, uncropped, centred, filling about 80% of the image, margin on all sides.
```

## mother-in-mud

ATTACH: FRAME 1 result

```text
OUTPUT: one isolated picture-book element for animation. Aspect 1:1, highest resolution.
ELEMENT: the mother buffalo only: head down to the muzzle, ears, very long crescent horns and the low hump of her back, ending in a flat straight waterline at the bottom. No mud, no grass.
STYLE (match the attached reference image exactly): hand-painted transparent watercolour, visible pigment granulation, mottled washes with darker pooled rims; characters and objects drawn with a loose, broken, warm dark-brown brush line (#4A372B); soft limited palette. Not vector, not 3D, not cel shading, not glossy digital paint. No text, signature, watermark, frame or border.
BACKGROUND (critical, used to cut the element out in software): one perfectly flat, uniform, solid magenta (#FF00FF) filling every pixel outside the element. No paper texture, gradient, shadow, ground, glow or reflection on it. No magenta anywhere inside the element. Do NOT draw a transparency checkerboard.
EDGES: a continuous, crisp outer brown line; no soft wash bleeding into the background.
FRAMING: the whole element, uncropped, centred, filling about 80% of the image, margin on all sides.
```

## mud-pool

ATTACH: FRAME 1 result

```text
OUTPUT: one isolated picture-book element for animation. Aspect 16:9, highest resolution.
ELEMENT: an empty shallow mud pool seen at a low angle, a wide flat oval of earthy brown, with no animals and no grass.
STYLE (match the attached reference image exactly): hand-painted transparent watercolour, visible pigment granulation, mottled washes with darker pooled rims; characters and objects drawn with a loose, broken, warm dark-brown brush line (#4A372B); soft limited palette. Not vector, not 3D, not cel shading, not glossy digital paint. No text, signature, watermark, frame or border.
BACKGROUND (critical, used to cut the element out in software): one perfectly flat, uniform, solid magenta (#FF00FF) filling every pixel outside the element. No paper texture, gradient, shadow, ground, glow or reflection on it. No magenta anywhere inside the element. Do NOT draw a transparency checkerboard.
EDGES: a continuous, crisp outer brown line; no soft wash bleeding into the background.
FRAMING: the whole element, uncropped, centred, filling about 80% of the image, margin on all sides.
```

## pond

ATTACH: FRAME 2 result

```text
OUTPUT: one isolated picture-book element for animation. Aspect 16:9, highest resolution.
ELEMENT: the irregular soft teal pond water only, with deeper teal in the middle and thin unpainted glints; no duck, plants or ripples.
STYLE (match the attached reference image exactly): hand-painted transparent watercolour, visible pigment granulation, mottled washes with darker pooled rims; characters and objects drawn with a loose, broken, warm dark-brown brush line (#4A372B); soft limited palette. Not vector, not 3D, not cel shading, not glossy digital paint. No text, signature, watermark, frame or border.
BACKGROUND (critical): pure flat white (#FFFFFF), no paper texture, no shadow. This layer is multiplied onto a paper texture in software, so white becomes invisible and soft washed edges are wanted.
```

## lily-pads

ATTACH: FRAME 2 result

```text
OUTPUT: one isolated picture-book element for animation. Aspect 1:1, highest resolution.
ELEMENT: three separate round green lily pads, one carrying a small pink lotus, well spaced, not overlapping.
STYLE (match the attached reference image exactly): hand-painted transparent watercolour, visible pigment granulation, mottled washes with darker pooled rims; characters and objects drawn with a loose, broken, warm dark-brown brush line (#4A372B); soft limited palette. Not vector, not 3D, not cel shading, not glossy digital paint. No text, signature, watermark, frame or border.
BACKGROUND (critical, used to cut the element out in software): one perfectly flat, uniform, solid pure blue (#0000FF) filling every pixel outside the element. No paper texture, gradient, shadow, ground, glow or reflection on it. No pure blue anywhere inside the element. Do NOT draw a transparency checkerboard.
EDGES: a continuous, crisp outer brown line; no soft wash bleeding into the background.
FRAMING: the whole element, uncropped, centred, filling about 80% of the image, margin on all sides.
```

## palm

ATTACH: FRAME 1 result

```text
OUTPUT: one isolated picture-book element for animation. Aspect 3:4, highest resolution.
ELEMENT: one slender sugar palm, complete from crown to base of trunk.
STYLE (match the attached reference image exactly): hand-painted transparent watercolour, visible pigment granulation, mottled washes with darker pooled rims; characters and objects drawn with a loose, broken, warm dark-brown brush line (#4A372B); soft limited palette. Not vector, not 3D, not cel shading, not glossy digital paint. No text, signature, watermark, frame or border.
BACKGROUND (critical, used to cut the element out in software): one perfectly flat, uniform, solid magenta (#FF00FF) filling every pixel outside the element. No paper texture, gradient, shadow, ground, glow or reflection on it. No magenta anywhere inside the element. Do NOT draw a transparency checkerboard.
EDGES: a continuous, crisp outer brown line; no soft wash bleeding into the background.
FRAMING: the whole element, uncropped, centred, filling about 80% of the image, margin on all sides.
```

## grass-tufts

ATTACH: FRAME 1 result

```text
OUTPUT: one isolated picture-book element for animation. Aspect 16:9, highest resolution.
ELEMENT: four separate clumps of long tapering grass blades in a single row, well spaced, not touching, two of them with a tiny coral or yellow flower.
STYLE (match the attached reference image exactly): hand-painted transparent watercolour, visible pigment granulation, mottled washes with darker pooled rims; characters and objects drawn with a loose, broken, warm dark-brown brush line (#4A372B); soft limited palette. Not vector, not 3D, not cel shading, not glossy digital paint. No text, signature, watermark, frame or border.
BACKGROUND (critical, used to cut the element out in software): one perfectly flat, uniform, solid magenta (#FF00FF) filling every pixel outside the element. No paper texture, gradient, shadow, ground, glow or reflection on it. No magenta anywhere inside the element. Do NOT draw a transparency checkerboard.
EDGES: a continuous, crisp outer brown line; no soft wash bleeding into the background.
FRAMING: the whole element, uncropped, centred, filling about 80% of the image, margin on all sides.
```
