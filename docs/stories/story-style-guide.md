# Watercolour in motion: the story style guide

A style guide for drawing Yak Rian’s stories with Gemini (Google’s AI that makes pictures). Every feature has a short code, so a look can be asked for, or adjusted, precisely.

This is a text copy, made on 1 January 2027, of the [Watercolour in motion page](https://claude.ai/artifact/Hw1ENWq9jAJUhJ3TCd7599). The page is the master: it is private to the owner, has the reference pictures and the tick boxes, and may have changed since. The pictures are left out here because they belong to their studios and artists.

## How to use

1. Start with one of the five [story looks](#the-five-story-looks), or pick single features from any artist further down.
2. Write the choice as codes. `M -M3 TK2` means the whole Mural look, without feature 3, plus feature 2 from Takahata.
3. Build the prompt as set out below and paste it into Gemini.

Story numbers such as 1B1 are explained in the [story briefs](story-briefs.md).

- A whole style (such as `M`) means its numbered features, its palette (`M-HEX`) if it has one, and its keep-out list (`M-X1` and so on). It doesn’t include the single-picture codes (`TK-a`).
- A minus always wins: the feature is taken out and its name is listed under “do not include”.
- Single-picture codes borrow the composition and paint of one reference picture.
- Mixing features that pull opposite ways (say, no outline and heavy outline) gives muddy results.
- These descriptions have not been tried in Gemini yet.

### Building the prompt

Send the feature wording, never the names of artists, films or characters. Group the chosen features under their headings, in this order: Surface and paint, Line, Colour, Light, Figures, Space and layout, Detail, Mood, Composition and treatment borrowed from one reference. Leave out empty headings.

```text
Create one original illustration for a picture story. Invent new characters and places; do not copy any existing artwork, film, game or character.

SCENE: [describe the scene here]

FORMAT: 4:3 landscape. No text, lettering, captions, watermarks or signatures.

ART STYLE (follow closely):

Surface and paint:
- [wording of each chosen feature]

DO NOT INCLUDE:
- [each keep-out item, and the name of each feature taken out]

CONSISTENCY: use exactly this style, palette and line in every picture of the series, and keep each character’s face, proportions and clothes the same from picture to picture.
```

The shapes on offer are 4:3 landscape, 16:9 wide, 1:1 square, 3:4 portrait and 9:16 tall (phone).

## The five story looks

### W: Watercolour

Quiet, tender stories on bare paper.

**Stories in the brief** 1A2 1A3 1B3 2A2 2B1 2C2 3C1 3C3 4C1 4C3 5C1  
**Pictures to look at** Isao Takahata, with Kazuo Oga and Osamu Tanabe · Benjamin Renner · Kazuo Oga

#### Surface and paint

- `W1` **Real paper:** Paint it as a genuine hand-made transparent watercolour on cold-pressed cotton paper: the paper grain shows everywhere, pigment granulation settles in the hollows, and colour is never perfectly even.
- `W2` **Thin washes:** Lay colour as one or two thin washes per shape, darker where water pooled at an edge, with soft blooms where wetter paint pushed into drying paint.
- `W3` **Short of the line:** Let each wash stop short of, or slip just past, its outline, leaving slivers of bare paper between colour and line.

#### Line

- `W4` **Broken brown line:** Draw with a warm dark-brown broken line that has the drag of charcoal or a dry brush: thick on the underside of forms, hair-thin or missing altogether on the lit side.
- `W5` **Line only where needed:** Outline people and animals clearly; give distant plants and buildings little or no outline, so they are shapes of tone only.

#### Colour

- `W6` **Pale limited palette:** Use a pale, airy limited palette of sage, dusty blue, warm ochre and soft pink, with most values light and no pure black.
- `W7` **One strong accent:** Allow exactly one saturated accent colour in the picture, on the thing the reader should look at first.

#### Light

- `W8` **Soft daylight:** Light the scene with soft, even daylight: hardly any cast shadow, only a faint cool tint under figures to set them on the ground.

#### Space and layout

- `W9` **Paper-white vignette:** Fade the picture into bare white paper on all four sides as a ragged paper-white vignette; no rectangular edge and no frame.
- `W10` **Space to breathe:** Leave a third or more of the picture as negative space, with a small subject placed off centre.

#### Figures

- `W11` **Simple round people:** Draw characters with simple rounded forms, small dot or short-stroke eyes, a few economical lines for mouth and hands, and natural child-to-adult proportions; South-East Asian features and everyday Thai clothes.

#### Detail

- `W12` **Detail near, hint far:** Paint a few foreground objects (a leaf, a bowl, a sandal) with care and let everything farther away dissolve into pale suggestion.

#### Mood

- `W13` **Quiet pause:** The mood is a still, unhurried moment: gentle gestures, nothing dramatic.

#### Suggested palette

- `W-HEX` **Palette:** Use this palette as a guide (hex colour codes): paper #FBF7EC, sage #A9BFA0, dusty blue #9DB6C4, warm ochre #D9B06A, soft pink #E8B7AC, line brown #5B4636, accent vermilion #C8452D.

#### Keep out

- `W-X1` hard vector edges or digital airbrush gradients
- `W-X2` glossy 3D rendering or photographic realism
- `W-X3` pure black outlines of even thickness
- `W-X4` a busy background filled to every corner

### M: Temple mural

Thai painting tradition: flat space, gold and strong outline.

**Stories in the brief** 2B2 2C3 3A1 4A1 4B3 5A3 5B1  
**Pictures to look at** Temple mural painting · Hem Vejakorn (เหม เวชกร)

#### Surface and paint

- `M1` **Painted wall:** Paint it as a traditional Thai temple wall painting in matt tempera on plaster: slightly chalky colour, fine cracks and worn patches, faint brush marks.
- `M2` **Gold leaf:** Apply gold leaf to haloes, crowns, roof ridges, jewellery and magical objects, with visible square leaf edges and a little wear, so it reads as metal against matt paint.

#### Line

- `M3` **Fine even outline:** Enclose every figure, roof and leaf in a confident, fine, dark red-brown or black outline of nearly even weight, drawn with a long tapering brush.

#### Colour

- `M4` **Deep earth ground:** Set the picture on a deep ground of indigo-black, earth red or warm ochre, with figures in cream, vermilion, leaf green and indigo.
- `M5` **Flat colour:** Fill shapes with flat colour and at most a little soft shading along one edge; no cast shadows and no light source.

#### Space and layout

- `M6` **Tilted flat space:** Use flat perspective seen from above at a slant (oblique projection): parallel roof and floor lines stay parallel, farther things sit higher up the picture, not smaller.
- `M7` **Sinthao bands:** Divide or border the scene with sinthao, a crisp zigzag band of pointed triangles in red, gold and cream.
- `M8` **Framing arch:** Frame the most important figure with a pointed, flame-edged framing arch or a round gold disc behind the head.

#### Figures

- `M9` **Graceful dance poses:** Give noble and magical figures slim, elongated bodies, small calm faces with arched brows and almond eyes, and stylised dance-like hands with curving fingers; ordinary villagers are livelier and more relaxed.

#### Detail

- `M10` **Patterned cloth:** Cover clothing, thrones and curtains with tiny repeated gold and red pattern.
- `M11` **Kranok flames:** Edge clouds, waves, rocks and magic with kranok, the Thai flame-shaped curl that tapers to a sharp tip.
- `M12` **Stylised nature:** Draw trees as masses of individually painted leaves, rocks as stacked lobed shapes with dark edges, and water as repeated curling lines.

#### Mood

- `M13` **Ceremonial calm:** The mood is stately and storybook-like, with action shown by pose and gesture rather than motion blur.

#### Suggested palette

- `M-HEX` **Palette:** Use this palette as a guide (hex colour codes): indigo black #1C2340, earth red #8E2F1F, ochre #C08A3E, cream #EFE2C0, leaf green #3F6B4A, vermilion #C73E22, gold #C9A13B.

#### Keep out

- `M-X1` vanishing-point perspective or camera depth of field
- `M-X2` realistic modelling, cast shadows or lens effects
- `M-X3` glossy metallic 3D gold
- `M-X4` anime or western cartoon faces

### P: Shadow puppet

Black cut-outs against a glowing screen.

**Stories in the brief** 1C3 2A3 4B1 5A1 5B2 5C2  
**Pictures to look at** Lotte Reiniger

#### Surface and paint

- `P1` **Lit screen:** Show the scene as a shadow-puppet play: a woven cotton screen lit from behind, its fine weave and slight creases visible.
- `P2` **Cut leather:** Make every figure and object a flat cut-out of thick hide or card, with crisp knife-cut edges.

#### Line

- `P3` **Lace cut-work:** Decorate the inside of each silhouette with small punched holes, slits and lace-like cut ornament through which the background light shines.
- `P4` **Rods and joints:** Show thin dark control rods and small round rivets at the neck, elbows and knees, as on real puppets.

#### Colour

- `P5` **Black on one glow:** Keep figures solid black or very dark brown against a single warm glow that shades from pale candle yellow at the centre to deep orange and then plum at the edges.
- `P6` **Tinted hide:** Let a few important figures be translucent dyed leather glowing deep red, green or amber instead of black.

#### Light

- `P7` **One lamp:** Light everything from one flickering lamp behind the screen: a soft bright pool, darker corners, edges of distant puppets slightly blurred and paler.

#### Figures

- `P8` **Profile poses:** Draw faces in strict profile with a long expressive nose and chin line and an eye cut as a hole; bodies turned three quarters, hands large and readable.

#### Space and layout

- `P9` **Flat stage:** Arrange everything on one flat stage with a patterned ground strip along the bottom; no perspective at all, depth shown only by softer, paler shadows.

#### Detail

- `P10` **Cut-out scenery:** Build trees, houses, waves and clouds as lacy cut-outs with repeated leaf, scale and curl shapes.

#### Mood

- `P11` **Night theatre:** The mood is night-time story telling: intimate, magical and a little mysterious.

#### Suggested palette

- `P-HEX` **Palette:** Use this palette as a guide (hex colour codes): lamp centre #FFE7A3, orange #E8862E, plum edge #4A1F3D, figure black #14100E, hide red #8F2418, hide green #2F5B3C.

#### Keep out

- `P-X1` grey, soft or painterly shading on the figures
- `P-X2` front-facing realistic faces
- `P-X3` three-dimensional depth or cast perspective
- `P-X4` frightening gore or horror imagery

### N: Living nature

Pattern grows through clouds, water and leaves; colour carries the feeling.

**Stories in the brief** 1B1 2B3 3A3 3B2 4A3  
**Pictures to look at** Tomm Moore and Cartoon Saloon · Conrad Roset: *Gris*

#### Surface and paint

- `N1` **Grainy wash:** Combine hand-painted watercolour washes with a visible grainy texture in every colour, like pigment on rough paper with printed speckle.

#### Line

- `N2` **Fine dark linework:** Draw trees, roots, scales and rocks with fine, dense dark line inside the colour, leaving characters with a cleaner, simpler outline.

#### Detail

- `N3` **Kranok in nature:** Shape clouds, ripples, smoke, roots and tree crowns as curling Thai kranok flames, woven into the landscape itself and not added as a border.
- `N4` **Spiral roots:** Let roots, vines and currents twist into spirals and interlocking loops that lead the eye to the subject.

#### Colour

- `N5` **Colour tells the story:** Choose one dominant colour family for the whole scene as its colour key (drained grey-ochre for drought or loneliness, flooding teal, green and coral for life), with a small complementary accent.
- `N6` **Glowing magic:** Paint magical things as luminous warm gold or pale light with fine drawn pattern inside, against cool dark surroundings.

#### Light

- `N7` **Light shafts:** Add soft slanting shafts of light and a few floating motes.

#### Space and layout

- `N8` **Nature frames the subject:** Arrange trunks, leaves or waves into a rounded frame round a brighter clearing where the subject stands (foreground framing).
- `N9` **Flat layered depth:** Build depth from flat overlapping layers (flat composition), darker and more detailed in front, paler and simpler behind.
- `N10` **Tiny hero, huge world:** Make the landscape enormous and the characters small (negative space around them).

#### Figures

- `N11` **Round friendly shapes:** Draw friendly characters from simple rounded shapes with large readable eyes; sharp angles mean threat or stubbornness (shape language).

#### Mood

- `N12` **Wonder:** The mood is wonder: nature feels alive and watching.

#### Suggested palette

- `N-HEX` **Palette:** Use this palette as a guide (hex colour codes): deep teal #12505B, jade #2F8F78, coral #E9735B, spirit gold #F2C14E, night indigo #1B2450, drought ochre #B59A6A, mist #DCE8E2.

#### Keep out

- `N-X1` photographic textures
- `N-X2` plain smooth gradients with no grain
- `N-X3` ornament so dense that the subject is lost
- `N-X4` neon or plastic colours

### T: Paper theatre

Angular card puppets pinned together on a shallow, crowded stage, in aged earth colours.

This is an approved art style. No story in the brief uses this look yet. The feature wording comes from the owner’s specification, and the pictures were supplied by the owner on 1 January 2027. They show it with Thai dress, headdresses, temples and gold patterned cloth, which the whole style T does not ask for: name these in the scene description, or also tick a picture code.

#### Reference pictures

- `T-a` The prince faces the ogre.
  - **Shows:** A prince with a sword and three companions on the left, facing a huge ogre lunging from the right, a temple and a round moon behind.
  - **Look:** Wide, almost flat confrontation: a row of small profile figures on the left and one giant figure filling the right, leaning in across a dark gap. Very dark, low-contrast ground of olive-black and umber torn-paper shapes, one pale parchment sky panel with a round paper moon. Figures in pale buff card with gilded patterned collars and cloth, brass pins at every joint. Worn, scratched, grainy surface; shallow relief with faint shadows.
- `T-b` Flute and giantess by the sea.
  - **Shows:** A young man playing a flute on a rock and a green ogress resting their chin on their hands in the waves.
  - **Look:** Two large figures facing each other across the frame, one small and one huge, with the sea between. Layered scroll-shaped card waves in slate blue and cream, a red-sailed junk and a big gold paper moon in a pale sky. Strong raised relief with clear cast shadows, warm light; pale buff and moss green figures, rust cloth, brass pins.
- `T-c` Winged maiden and prince in the forest.
  - **Shows:** A winged, bird-tailed maiden and a prince holding hands, with deer and a pavilion among trees.
  - **Look:** Quiet two-figure profile composition meeting at the hands in the centre. Deep indigo-black night with rounded layered treetops, small gold moon. Scales, feathers and flame-shaped tail built from many small overlapping card pieces; gilded headdresses; soft warm light and distinct shadows.
- `T-d` Monkey warrior fights the ogre.
  - **Shows:** A white monkey with a dagger leaping at a green ogre with a club, temple spires and tiny silhouette soldiers behind.
  - **Look:** Crowded action on strong diagonals: crossed limbs and weapons fill the frame. Cream swirl-patterned monkey against a large moss-green ogre; behind them flat black silhouette soldiers, spires and a wall in muted red and ochre. Raised pieces, brass pins, heavy gold patterned collars.
- `T-e` Mermaid-child offers a shell.
  - **Shows:** A kneeling woman on a rock reaching to a mermaid child who holds up a shell, with a junk and temple skyline beyond.
  - **Look:** Gentle low composition: the two figures make a shallow arc with the shell near the centre and much open sea and sky. Rows of layered card waves with curled crests, slate blue and grey; parchment sky, large gold moon, dark spire silhouettes on a headland. Calm, warm, clearly dimensional.

#### Surface and paint

- `T1` **Photographed paper theatre:** Make it look like a photograph of a real handcrafted miniature paper theatre, its figures and objects individually cut, painted, layered and pinned paper and cardboard; not a flat illustration with a paper texture, and not digital 3D.
- `T2` **Separate cut pieces:** Build each figure from separate hand-cut pieces (head, face, hair, neck, torso, clothing, upper arms, forearms, hands, thighs, lower legs, feet), with irregular edges that show the thickness of the card; details such as eyes, noses, collars, buttons and pockets are painted or stuck-on paper shapes.
- `T3` **Pins and brads:** Join the pieces with small visible brass paper fasteners, dark pins or rivets at shoulders, elbows, hips and knees, looking like real hardware set into the card, not painted dots.
- `T4` **Layered relief:** Stack paper and card at slightly different depths, some pieces raised on spacers, with folds, slight warping and uneven surfaces, like a shallow relief between collage, sculpture and stage scenery.
- `T5` **Aged, worn material:** Use aged parchment, yellowed and weathered printed paper and painted cardboard with visible grain and fibres, faded uneven pigment, scratches, scuffs, stains, abrasion and fine cracks.

#### Line

- `T6` **Charcoal contour:** Draw bold, irregular, dark outlines like charcoal, graphite or imperfect printing ink, varying in thickness, slightly shaky and angular, with little hatching.

#### Colour

- `T7` **Aged earth palette:** Use a restricted, muted, earthy palette that looks naturally aged and pigment-based, low to moderate in saturation, with very little pure white or pure black.

#### Light

- `T8` **Warm light, real shadows:** Light it with soft, warm light from one side, so raised pieces cast small delicate shadows on the layers beneath, with contact shadows along overlaps and round the joints; no glossy highlights or cinematic lighting.

#### Figures

- `T9` **Angular puppet bodies:** Give people angular, geometric bodies made of flat polygons, trapezoids and long triangles: narrow elongated torsos, large heads, narrow necks, angular shoulders, simplified limbs and stiff marionette postures, distorted but clearly human.
- `T10` **Planar faces:** Build faces from flat intersecting shapes: wedge-shaped profiles, prominent cheekbones, narrow chins, high foreheads, long narrow geometric noses, small mouths and simple brows.
- `T11` **Quiet, ambiguous eyes:** Give large, darkly outlined almond eyes, often slightly asymmetrical, with small pupils; expressions restrained, melancholy, thoughtful or watchful, never cute or broadly smiling.

#### Space and layout

- `T12` **Crowded shallow stage:** Compose as a shallow stage set: overlapping figures and objects, larger in front and smaller behind, frontal and three-quarter views, depth from overlap and scale and not strict perspective; full and rhythmical but not chaotic.

#### Detail

- `T13` **Ladders and towers:** Where the scene allows, include ladders, scaffolding, towers, angular buildings, machinery, signs and symbolic geometric shapes.

#### Mood

- `T14` **Melancholy theatre:** The mood is historical, theatrical, thoughtful, melancholy and faintly surreal.

#### Suggested palette

- `T-HEX` **Palette:** Use this palette as a guide (hex colour codes): ochre #B69A5E, parchment #D0B77E, burnt umber #704B32, olive #55563A, oxidised rust #874D38, charcoal #29251E, dirty beige #A58D63, faded terracotta #98634C.

#### Keep out

- `T-X1` photorealism, realistic anatomy or realistic skin
- `T-X2` smooth vector art, clean geometric shapes or crisp machine-cut edges
- `T-X3` glossy digital painting, polished 3D rendering or cinematic lighting
- `T-X4` anime, manga, comic-book or contemporary cartoon style, or cute characters
- `T-X5` vivid, neon or bright primary colours and smooth gradients
- `T-X6` a flat illustration with only a paper texture on top
- `T-X7` symmetrical realistic faces or exaggerated expressions
- `T-X8` realistic perspective

#### How it moves (for the app’s code, not for Gemini)

- Move each piece round its pin. Heads turn separately from bodies; arms and legs swing as separate segments.
- Move in small, slightly stiff steps, like stop-motion (moving a puppet a little between photographs), with tiny jumps and imperfections.
- No smooth 3D movement, rubbery bending or melting and changing shape.
- Let front, middle and back layers shift by different amounts (parallax), nearer ones a little more.
- Keep each puppet’s shapes, joints, colours, texture, size and lighting the same from frame to frame.

#### If you can’t have everything, keep these first

1. Real-looking depth: separate card pieces, thickness and cast shadows
2. Jointed puppets with visible pins or brads
3. Angular figures with hard-to-read faces
4. The muted earth palette
5. Aged, distressed paper
6. A layered, shallow stage
7. When animated: stop-motion movement and gentle parallax

#### Check each picture or animation

- Do the figures look assembled from cut pieces, not painted digitally?
- Can you see edges, thickness, overlaps and small shadows?
- Do the joints look like real pins or brads?
- Are faces angular, long and restrained?
- Is the palette earthy, muted and aged?
- Does it look like a miniature theatre?
- When animated, do the parts move on their joints without changing shape?

## Watercolour and close cousins on screen

### TK: Isao Takahata, with Kazuo Oga and Osamu Tanabe

Japan, Studio Ghibli. *My Neighbors the Yamadas* (1999) and *The Tale of the Princess Kaguya* (2013). If you study only one section, make it this one.

#### Reference pictures

- `TK-a` *Kaguya*: the bamboo shoot. Soft washes with almost no outline.
  - **Shows:** A tall bamboo shoot with a tiny sleeping figure in its tip, between upright bamboo stems.
  - **Look:** Close, centred, strictly vertical composition: one warm form between parallel cool stems that run off the top. Background is a single blue-green wash, mottled and granulation-speckled, darker at one side. Stems are drawn with a thin, broken charcoal line and tinted flat; the centre object is layered buff and rose with darker tapered streaks and pale yellow-green tips. Soft diffuse light, no cast shadows.
- `TK-b` *Kaguya*: the edges dissolve into paper.
  - **Shows:** A baby crawling beside striped piglets under large trees, with tall wild flowers in front.
  - **Look:** Wide view on a nearly white ground. Far trees are only pale grey-green washes with a few pencil trunk lines, fading to nothing. Middle ground figures are small, outlined in thin warm brown, filled with one flat pale tone each. Foreground grasses and flowers are single tapered strokes in several greens with small dabs of yellow and clear blue. High-key, airy, no shadows.
- `TK-c` *Kaguya*: the great cherry tree, one of the film’s best-known images.
  - **Shows:** A vast blossoming tree on a rounded grassy rise, with a small figure in pink reaching out beneath it.
  - **Look:** One enormous mass fills the upper two thirds: thousands of tiny dabs and dots of white, shell pink and peach with paper showing between, hung on dark, dry-brushed trunk and twigs. A smooth, pale green mound curves across the bottom. The single saturated pink figure is tiny against the mass. Misty blue-grey distance, soft edges, very high value.
- `TK-d` *Kaguya*: the procession from the moon, all pale line and cloud.
  - **Shows:** A procession of small musicians and a canopy carriage riding on clouds, seen from above.
  - **Look:** High-angle, diagonal procession of dozens of tiny figures. Extremely pale pastel: lilac, mint, butter yellow and pink drawn with hair-fine coloured line on white. Clouds are white shapes with soft lobed edges against a flat mid-grey sky with feathered, airbrush-like borders. No shadows, weightless, the figures evenly spaced like ornament.
- `TK-e` *Yamadas*: a bamboo grove in a few upright strokes.
  - **Shows:** A stout man raising a sword in a bamboo grove, two small people in a boat behind.
  - **Look:** Flat, bright, sketch-like. A thick, soft, grey-brown pencil broken line round simple rounded figures; flat pale fills with a slight watercolour mottle. Background of many thin upright strokes in turquoise, blue and yellow-green, lighter in the middle, the tops running off frame. Ground left as white paper with a few green dabs.
- `TK-f` *Yamadas*: a flight across patterned fields.
  - **Shows:** Storks carrying bundled babies over striped vegetable fields.
  - **Look:** Steep bird’s-eye view with diagonal furrows. The field is a regular pattern of loose green rosettes on salmon-pink stripes, painted in wet, uneven washes. Large birds in flat grey, white and black cut across the pattern with thin dry line. Pale, chalky, high-key; depth comes only from size and overlap.

**Good for** Bedtime, memory and family stories: 1A2, 1A3, 3C3, 4C1.

#### Line

- `TK1` **Sketch line:** Draw with a quick broken line in soft charcoal-brown that changes thickness with pressure, overshoots corners and leaves gaps.

#### Surface and paint

- `TK2` **Wash inside, paper outside:** Fill forms with a single pale wash that stops unevenly before the outline, so white paper rims the colour.
- `TK3` **Visible brush strokes:** Keep each brush stroke visible: streaked, dry brush ends on grass, bark and hair.

#### Colour

- `TK4` **Washed-out palette:** Use a very pale limited palette of grey-green, straw, blush pink and faded blue on warm white.
- `TK5` **Single bright accent:** Let one garment or blossom carry the only saturated colour.

#### Space and layout

- `TK6` **Vanishing edges:** Let the scene dissolve into bare paper at the edges as a paper-white vignette, the ground fading out under the figures.
- `TK7` **Calm wide view:** Compose as a calm wide view with a low, level eye line and much negative space above.

#### Figures

- `TK8` **Plain soft faces:** Keep faces flat and plain: thin lines for features, a faint round blush, no shading.

#### Detail

- `TK9` **Grass in single strokes:** Paint foreground grasses and flowers as individual tapered strokes and dots.

#### Keep out

- `TK-X1` solid even outlines
- `TK-X2` filled, saturated backgrounds
- `TK-X3` glossy highlights

Read more and picture source: [Studio Ghibli stills](https://www.ghibli.jp/works/kaguyahime/) · [Kazuo Oga at Open Culture](https://www.openculture.com/2021/01/a-look-inside-the-painting-process-of-the-studio-ghibli-artist-kazuo-oga.html)

### SH: Te Wei and the Shanghai Animation Film Studio

China. *Little Tadpoles Looking for Mama* (1960), the first **ink-wash** animation, and *Feeling from Mountain and Water* (1988).

#### Reference pictures

- `SH-a` *Little Tadpoles*, based on the painter Qi Baishi.
  - **Shows:** Four ink-wash frames: tadpoles among stems, a hen and chicks under gourds, red goldfish, frogs on lotus leaves.
  - **Look:** Warm cream paper. Creatures made from a few loaded-brush strokes with no outline; leaves are broad grey-blue and green washes with darker veins drawn wet; stems are single long segmented strokes. Accents of vermilion, yellow and magenta. Mostly empty paper, subjects entering from the edges.
- `SH-b` Ink-wash films from the Shanghai studio.
  - **Shows:** Four frames: an old scholar, a figure on a misty crag, a girl with a fawn, a red deer above a gorge.
  - **Look:** Black ink in many dilutions: cliffs built from rough, wet, broken dabs with white gaps, mist left as bare paper with faint grey blooms. Figures outlined in a fine swelling line with light flat tints of blue-green and red. Strong contrast between near black rock and empty air.
- `SH-c` *Feeling from Mountain and Water* (1988).
  - **Shows:** A youth in a white robe playing a leaf, holding a long rod.
  - **Look:** Figure study on pure white. Robe described only by a supple black calligraphic line, thick to hair-thin; hair is one solid wet black mass with soft bleeding edge; faint grey-blue and rose washes inside. No background at all. Long diagonal stroke crosses the whole frame.

**Good for** Water and animal stories: 1A2, 1B1, 2A2, 2B1.

#### Surface and paint

- `SH1` **One-load ink strokes:** Build each animal and plant from single strokes of a loaded Chinese brush: dense in the heart of the stroke and feathering softly at the edge (ink wash).
- `SH2` **Wet bleeding:** Let pigment bleed wet-on-wet into absorbent rice paper, giving furry soft edges.

#### Line

- `SH3` **No outline on creatures:** Give small creatures and leaves no outline at all, only tone; use a fine springy calligraphic line only for faces, robes and hands.

#### Colour

- `SH4` **Ink and one red:** Use ink in five values from pale grey to black, muted blue-green, and small touches of vermilion.

#### Space and layout

- `SH5` **Empty paper is water:** Leave most of the sheet untouched off-white paper to stand for water, mist and sky (negative space).
- `SH6` **Diagonal stems:** Compose with a few long diagonal stems, branches or cliffs entering from the edges.

#### Detail

- `SH7` **Lively small life:** Show tiny creatures (tadpoles, chicks, fish) as a few decisive dabs, each tilted differently.

#### Mood

- `SH8` **Poetic stillness:** The mood is slow, spare and poetic.

#### Keep out

- `SH-X1` any background fill
- `SH-X2` hard geometric shapes
- `SH-X3` heavy texture or many colours

Read more and picture source: [Animation Obsessive on ink-wash animation](https://animationobsessive.substack.com/p/animating-chinese-ink-wash-paintings)

### CS: Tomm Moore and Cartoon Saloon

Ireland. *The Secret of Kells* (2009), *Song of the Sea* (2014), *Wolfwalkers* (2020, with Ross Stewart). The closest match to what you want: watercolour texture plus a national tradition of **ornament**.

#### Reference pictures

- `CS-a` *Song of the Sea*: roots as spiral pattern.
  - **Shows:** A child peering out from a tangle of giant tree roots in a dark forest.
  - **Look:** Symmetrical: a huge trunk fills the centre and its roots pour down in curling, spiralling, parallel-lined bands of rust, rose and slate. Background is flat blue-black with faint vertical brush streaks and silhouetted conifers. Fine pale line decoration on wood, tiny pale mushrooms. The only warm light spot is the small round face, which reads instantly.
- `CS-b` *Song of the Sea*: a granular wash for sea and sky.
  - **Shows:** A tall cliff with a lighthouse above a calm sea and huge soft sky.
  - **Look:** Very open composition: two thirds sky, low flat horizon, mass pushed to one side. Sky is mottled teal fading to cream-white cloud with sponged granulation. Sea a flat deep green band with short darker strokes. Cliff edge is a crisp scalloped shape with stacked rounded rocks decorated with dots and lines; flat shapes, no modelling.
- `CS-c` *Song of the Sea*: light as drawn pattern.
  - **Shows:** A tiny figure before a huge swirl of white hair enclosing a glowing shape in a cave.
  - **Look:** Symmetrical oval vortex made of thousands of fine white flowing lines, framing a deep violet-brown interior. A central pale-lilac light sends straight translucent rays fanning downward. Faint spirals in the corners, round dark boulders below, one tiny warm figure for scale. Luminous against dark.
- `CS-d` *Wolfwalkers*: the forest frames the wolf like a manuscript border.
  - **Shows:** A wolf standing in a sunlit gap at the end of a tunnel of twisted trees.
  - **Look:** Circular framing arch of curving trunks in deep pine green and blue, every surface covered in wavy, scratchy pen line. The centre is a warm cream-and-amber glow with swirling pale strokes. The animal is a dark flat silhouette with bright eyes. Rusty orange foliage across the top; the path leads in with horizontal bands of light.
- `CS-e` *Wolfwalkers*: the spirit drawn in glowing gold swirls.
  - **Shows:** A glowing golden wolf spirit leaping over a sleeping girl in an attic room.
  - **Look:** A luminous yellow creature drawn as a single flowing shape with white spiral and scale ornament inside and a soft halo, arched across the frame. The room is ruled, angular line work: triangular roof beams with hatched woodblock print texture, flat panels of ochre, brown and dusty violet, one blue geometric window. Small floating sparks.
- `CS-f` *Kells*: flat red and black, entirely as design.
  - **Shows:** Horned raiders with torches climbing steps.
  - **Look:** Pure flat graphic design: solid scarlet field, figures and stairs as jet-black cut shapes, smoke as white curling forms. All round the edge, a jagged border of triangles and fine geometric white-on-pink and white-on-black pattern. No texture or shading; rhythm from repeated silhouettes stepping diagonally.

**Good for** Folk tales with magic in nature: 1B1, 2B3, 3A3, 3B2, 4A3.

#### Detail

- `CS1` **Ornament as landscape:** Turn national decorative motifs into the landscape itself: curls in roots and sea, interlace in branches, geometric bands as borders (ornament).

#### Space and layout

- `CS2` **Flat, designed space:** Use flat composition: overlapping flat shapes, almost no perspective, side-on view with symmetry around the subject.
- `CS3` **Organic frame:** Ring the subject with a circle or arch made of trunks, hair, smoke or rock.

#### Surface and paint

- `CS4` **Speckled washes:** Fill shapes with mottled, granulation-rich watercolour washes and a fine printed grain.

#### Line

- `CS5` **Two kinds of line:** Draw wild places with loose, sketchy, scratchy pencil line that shows construction, and towns or indoor places with ruled, boxy, woodblock print line.

#### Colour

- `CS6` **Jewel colour on dark:** Set glowing gold, pale cyan or vermilion against deep indigo, pine green or black.
- `CS9` **Graphic red and black:** For moments of danger use a bold flat scheme of pure red, black and white with jagged patterned borders.

#### Light

- `CS7` **Drawn light:** Draw light as pattern: thin radiating beams, glowing scales and floating dots.

#### Figures

- `CS8` **Shape language:** Build characters from strong simple shapes: round for wild, warm characters; squared and pointed for stern ones (shape language).

#### Keep out

- `CS-X1` realistic lighting and anatomy
- `CS-X2` smooth airbrushing
- `CS-X3` ornament pasted on as a separate frame

Read more and picture source: [Song of the Sea](https://www.cartoonsaloon.ie/irish-animation-studio/feature-films/song-of-the-sea/) · [Wolfwalkers](https://www.cartoonsaloon.ie/irish-animation-studio/feature-films/wolfwalkers/) · [Kells](https://www.cartoonsaloon.ie/irish-animation-studio/feature-films/the-secret-of-kells/) · [Directors on shape language](https://theplaylist.net/wolfwalkers-directors-interview-20201210/)

### ER: Benjamin Renner

France. *Ernest & Celestine* (2012, directed with Stéphane Aubier and Vincent Patar), from Gabrielle Vincent’s picture books.

#### Reference pictures

- `ER-a` A doorway wash that stops where it needs to.
  - **Shows:** A mouse peeping from a low opening at the foot of a wall.
  - **Look:** Extremely restrained: pale blue-grey and cream washes, thin sepia line that breaks and wobbles, a single soft dark arch holding the only figure. Paving suggested by a few faint lines. Most of the sheet is almost blank; the painting stops loosely at the edges.
- `ER-b` Busy rooms held together by one warm tone.
  - **Shows:** A bear playing violin by a bed with a mouse, and a cluttered attic workshop.
  - **Look:** Warm cream, honey and soft sage throughout. Loose brown pen line with hatching on beams and objects; light uneven washes that leave white gaps; rounded furniture slightly out of true. Window light floods the middle to near white. Dense small clutter kept light so figures still read.
- `ER-c` Winter: the paper does most of the work.
  - **Shows:** Winter: snowy treetops and town, a yellow shop front, a hut among bare trees.
  - **Look:** Snow is untouched white paper. Twigs are fine dry pencil-and-brush flicks; buildings are pale butter yellow with thin sketch line; skies are a faint gradient of lilac to apricot. Extremely high value, very low contrast, edges dissolving.

**Good for** Friendship and home stories: 1A3, 2A3, 3C1, 4C3.

#### Line

- `ER1` **Loose sepia line:** Draw with a thin, loose, wobbly sepia pen-and-brush line with breaks and doubled strokes, as in a quick sketchbook (loose line art).

#### Surface and paint

- `ER2` **Light tinted washes:** Tint with very light, watery washes that pool in places and leave much paper showing.

#### Colour

- `ER3` **One warm family per room:** Indoors, keep everything in one warm family of cream, honey and faded green.
- `ER4` **Winter whites:** For cold or empty moments, paint almost entirely with the white of the paper and the faintest blue-violet shadows.

#### Space and layout

- `ER5` **Fade before the frame:** Stop the painting before it reaches the edges, fading to white.

#### Figures

- `ER6` **Soft rounded characters:** Make characters rounded and pear-shaped with tiny features and expressive posture, slightly more solid in colour than what surrounds them.

#### Detail

- `ER7` **Cosy clutter:** Fill rooms with small hand-drawn objects (jars, shoes, papers, beams) sketched lightly.

#### Keep out

- `ER-X1` saturated colour
- `ER-X2` crisp mechanical straight lines
- `ER-X3` dark heavy shadows

Read more and picture source: [Animation Obsessive on the film’s look](https://animationobsessive.substack.com/p/the-look-of-ernest-and-celestine)

### LS: Chris Sanders and Ric Sluiter: *Lilo & Stitch*

United States, 2002. Disney returned to watercolour backgrounds for the first time in decades. The background team trained for months to do it.

#### Reference pictures

- `LS-a` Watercolour backgrounds: warm day and blue night.
  - **Shows:** A village street, a path under trees, a bedroom at night and a sea cliff.
  - **Look:** Four lighting moods in smooth layered watercolour: warm noon with cream walls and hard-edged leaf shadows; dappled shade with violet ground; night in deep blue with one warm yellow bed cover; bright sea with slanting light bands. Rounded, chunky forms; shadows always coloured.
- `LS-b` Violet and pink shade.
  - **Shows:** A steep street with a flower cart, and a bedroom lit through a door.
  - **Look:** Whole frame keyed to rose, violet and orange. Long diagonal kerb and steps lead the eye; low sun throws crisp lilac shadows; an open doorway glows pale gold. Soft mottled texture on walls, small sharp highlights on edges, curved and slightly leaning architecture.
- `LS-c` A whole frame pushed into one night colour.
  - **Shows:** A girl looking up from a window sill in a dim room.
  - **Look:** Single blue-green night colour key over everything, including the character. High-angle view, a strong diagonal sill in the foreground. Character in flat cel colour with one darker shadow tone and clean line, over a textured painted room that recedes into darkness.

**Good for** Sunny village and riverside stories: 2A2, 2B1, 3C1, 4A3.

#### Colour

- `LS1` **Sunny saturation:** Use rich, sun-warmed watercolour: leaf green, sea blue, mustard, terracotta.
- `LS2` **Coloured shadows:** Paint shadows as clear violet, blue or teal, never grey or black (coloured shadows).
- `LS3` **One hue for night:** For night or dusk, wash the whole picture into one colour key (deep blue-green or rose), letting one warm doorway or lamp stand out.

#### Light

- `LS4` **Dappled tropical light:** Throw dappled sunlight through leaves, with warm bounce light in the shade and a glow round windows and doors.

#### Surface and paint

- `LS5` **Smooth layered watercolour:** Build backgrounds from soft, smooth, layered washes with crisp accents on lit edges.

#### Figures

- `LS6` **Everything curved:** Curve every form: chunky rounded furniture, bulging posts, swelling leaves, no straight edge or sharp corner.
- `LS7` **Flat characters on painted ground:** Draw characters in flat cel colour with one shadow tone and a clean coloured outline, over the textured painted background.

#### Detail

- `LS8` **Lived-in places:** Show lived-in tropical places: hand-painted signs, carts, verandas, potted plants.

#### Keep out

- `LS-X1` pale washed-out colour
- `LS-X2` ruled straight architecture
- `LS-X3` grey shadows

Read more and picture source: [Animation Obsessive on its shape and colour](https://animationobsessive.substack.com/p/the-shape-and-color-of-lilo-and-stitch)

### DW: Michaël Dudok de Wit

Netherlands. *Father and Daughter* (2000) and *The Red Turtle* (2016). His backgrounds are charcoal and pencil with colour added, a cousin of watercolour.

#### Reference pictures

- `DW-a` *The Red Turtle* (poster).
  - **Shows:** Poster: two people walking on a long empty beach (ignore the lettering).
  - **Look:** Two tiny figures high in the frame on a vast flat beach, with long soft reflections below. Sandy ochre and faded turquoise only, grainy smudged texture, simple clean horizon, small detail of creatures in one corner. Calm, sunlit, enormous space.

**Good for** Lonely or reflective moments: 2A3, 5C1, 5C2.

#### Space and layout

- `DW1` **Tiny figures:** Make figures very small, under a tenth of the picture height, in a very large, simple landscape.
- `DW2` **Single level horizon:** Divide the picture with one calm level horizon and broad bands of sand, water and sky.

#### Colour

- `DW3` **One hue per scene:** Keep the whole scene close to one hue (monochrome): warm ochre by day, cool grey-blue by night.

#### Surface and paint

- `DW4` **Charcoal grain:** Give skies and ground a smudged charcoal and pencil texture, with colour washed thinly over it.

#### Light

- `DW5` **Long shadows:** Show a clear low sun with long, simple shadows and soft reflections on wet ground.

#### Figures

- `DW6` **Plain small people:** Draw people very simply, readable by posture and silhouette.

#### Mood

- `DW7` **Silence:** The mood is spacious, silent and patient.

#### Keep out

- `DW-X1` detailed faces
- `DW-X2` many colours
- `DW-X3` crowded composition

Read more and picture source: [BFI on The Red Turtle](https://www.bfi.org.uk/sight-and-sound/reviews/red-turtle-first-look) · [Wikipedia](https://en.wikipedia.org/wiki/The_Red_Turtle)

## Painted video games

### GR: Conrad Roset: *Gris*

Spain, Nomada Studio, 2018. A game painted in watercolour and ink by an illustrator.

#### Reference pictures

- `GR-a` Wash, ink and leaf shapes.
  - **Shows:** A huge broken stone hand among looping vines, a tiny figure above it.
  - **Look:** Soft gradient from coral pink to pale teal with large blooms. Over it, flat translucent blue shapes with thin cracked line, and thick ribbon-like dark stems curving across the whole frame with small pointed leaves. Tiny red accent. Weightless.
- `GR-b` A statue painted as one giant bloom.
  - **Shows:** A colossal statue of a woman holding out her hand beside a ruined arch.
  - **Look:** Nearly white-blue ground with soft cloud. The giant profile is filled with bleeding pink, violet and blue watercolour, hair drawn as fine flowing lines; flat translucent light bands cross it. Architecture in crisp flat teal. One tiny dark-red figure.
- `GR-c` Mostly paper.
  - **Shows:** A great red bird behind a ruined colonnade.
  - **Look:** Almost entirely pale sage-cream paper with a faint diagonal light beam. One low, horizontal structure in soft pink-grey; a single burnt-orange flowing shape rises behind it with sharp feathery tips. Extreme restraint.
- `GR-d` Underwater, light in flat beams.
  - **Shows:** An underwater cavern with light beams and stepped rock.
  - **Look:** Monochrome teal to near-black. Flat solid black rock on one side, broad diagonal translucent light shafts, thin white curving lines for water surface and plants, small repeated triangles. Graphic, hushed, deep.

**Good for** Feelings shown through colour: 1B1, 2B3, 3A3, 5B2.

#### Surface and paint

- `GR1` **Big soft blooms:** Flood large areas with soft wet-on-wet colour that forms big blooms and spills freely past the shapes.

#### Line

- `GR2` **Thin precise ink:** Over the washes, draw architecture and branches with very thin, precise, elegant ink line and flat shapes.

#### Colour

- `GR3` **Two-colour harmony:** Use only two or three hues per scene in a gentle gradient, such as coral into pale teal (limited palette).
- `GR4` **Colour as progress:** Show loss with near-grey paper and returning joy with colour flooding in from one side.

#### Space and layout

- `GR5` **Monumental scale:** Make statues, hands, towers or trees monumental and the character a tiny dark or red mark (negative space).

#### Light

- `GR6` **Flat light beams:** Cross the picture with broad, translucent, straight diagonal beams of light.

#### Figures

- `GR7` **Elegant thin silhouette:** Draw the character as a simple tapering silhouette with minimal features.

#### Detail

- `GR8` **Geometric accents:** Scatter small flat triangles, leaves and cracks as quiet decoration.

#### Mood

- `GR9` **Dreamlike:** The mood is dreamlike, weightless and melancholy.

#### Keep out

- `GR-X1` thick cartoon outlines
- `GR-X2` busy earthy detail
- `GR-X3` many unrelated colours

Read more and picture source: [Gris on Steam](https://store.steampowered.com/app/683320/) · [Colossal](https://www.thisiscolossal.com/2018/09/gris-video-game-by-nomada-studio/)

### DD: Cédric Babouche: *Dordogne*

France, 2023. More than 180 landscapes painted by hand, then layered so you walk through them.

#### Reference pictures

- `DD-a` Unpainted paper as glare.
  - **Shows:** A girl walking below a country house among trees.
  - **Look:** Loose, wet watercolour with visible drips and hard water edges; trees as dabs of sap green and deep blue-green; the whole foreground and path left as brilliant bare paper. Tiny crisp flat figure with an orange hat.
- `DD-b` A leaf frame round a bright clearing.
  - **Shows:** A girl and black cat walking through an arch of autumn-lit trees.
  - **Look:** A dark ring of trunks and leaves in olive, rust and near-black, painted wet with blotches, round a glowing cream-white centre with a faint distant village. Small crisp figures silhouetted in the bright opening.
- `DD-c` A warm interior, a good model for your rooms.
  - **Shows:** A sunny sitting room with armchair, lamp, plants and someone peeping round a door.
  - **Look:** Warm orange, ochre and red blocks of watercolour with white edges left between them; floor as loose brick-shaped strokes; tall leafy plants frame both sides; a doorway blazes pale yellow-white.

**Good for** Countryside and homecoming: 1A2, 3C3, 4C3.

#### Surface and paint

- `DD1` **Bold wet painting:** Paint with a fully loaded brush in confident, juicy dabs, wet colours merging on the paper, no outlines on the scenery.

#### Colour

- `DD2` **Summer greens and oranges:** Use warm summer colour: yellow-green, deep moss, burnt orange and red.

#### Light

- `DD3` **Paper is sunlight:** Leave brilliant unpainted white paper for glare, paths and sky (paper-white highlights).

#### Space and layout

- `DD4` **Leaf arch:** Frame a bright misty centre with a dark arch of foreground trunks and leaves (foreground framing).
- `DD5` **Layered depth:** Paint foreground, middle and distance as separate flat layers, each paler than the one in front (depth layers).

#### Figures

- `DD6` **Small crisp characters:** Set small, crisp, flat-coloured characters with one vivid red item against the soft painted world.

#### Detail

- `DD7` **Warm interiors:** Paint rooms in loose blocks of orange and cream with patterned floors and big leafy plants by a bright doorway.

#### Keep out

- `DD-X1` ink outlines round trees and walls
- `DD-X2` cool grey palette
- `DD-X3` smooth digital fill

Read more and picture source: [Dordogne on Steam](https://store.steampowered.com/app/1272840/) · [Making of, CNC](https://www.cnc.fr/web/en/news/dordogne-the-story-behind-a-watercolour-video-game_1905450)

### OK: Hideki Kamiya: *Ōkami*

Japan, Clover Studio, 2006. Styled on **sumi-e** (Japanese ink painting) and woodblock prints.

#### Reference pictures

- `OK-a` A village in heavy brush outline.
  - **Shows:** A white wolf in a village with timber houses and windmills.
  - **Look:** Very heavy, uneven black brush outlines; flat ochre, rust and olive fills with paper grain and hatching; flat cobalt sky; a pale swirling brush stroke of wind. Deep, chunky, theatrical.
- `OK-b` Coast with a paper grain.
  - **Shows:** A high view over a bay with a pavilion and wreck.
  - **Look:** Dark inked rocks and roofs framing a luminous turquoise and sand bay; distant blue mountains with dry-brush snow; flicked black strokes for wind and birds; grain over everything.
- `OK-c` Ink strokes as action.
  - **Shows:** A battle against a stone-like serpent, with swirling dust.
  - **Look:** Khaki-gold ground, carved grey forms covered in brushed key-pattern, dust as pale spiral curls, scattered brown fragments and orange sparks. Busy, rotational movement.

**Good for** Action folk tales: 3A1, 3B2, 4A1, 4B3.

#### Line

- `OK1` **Heavy brush outline:** Outline every form with a thick, black, tapering brush stroke that swells and thins (calligraphic line), with flicked dry ends (sumi-e).

#### Surface and paint

- `OK2` **Paper over everything:** Lay a visible rough paper grain over the whole picture, sky included.

#### Colour

- `OK3` **Woodblock colour:** Fill with flat, slightly uneven woodblock print colour: earthy browns and greens against bright turquoise or cobalt.

#### Detail

- `OK4` **Ink wind and clouds:** Draw wind, motion and dust as brushed swirls, spirals and curling strokes.

#### Space and layout

- `OK5` **Deep storybook vista:** Show a dramatic view with depth, high viewpoint and big foreground roof or cliff.

#### Figures

- `OK6` **White hero:** Make the main animal or hero a clean white shape with a few vivid orange-red markings so it reads instantly.

#### Mood

- `OK7` **Heroic:** The mood is energetic, mythic and heroic.

#### Keep out

- `OK-X1` thin uniform vector lines
- `OK-X2` pastel softness
- `OK-X3` photorealism

Read more and picture source: [Ōkami HD on Steam](https://store.steampowered.com/app/587620/)

### CL: *Child of Light*

Canada, Ubisoft Montréal, 2014. A storybook watercolour game.

#### Reference pictures

- `CL-a` A dark frame and a pale distance.
  - **Shows:** A small flying girl in a flooded ice cavern.
  - **Look:** Monochrome aqua: dark jagged cave edges frame a blown-out pale centre; layered mist over water; fine ink drawing on rocks and statues. The one small red-and-gold figure is unmissable.
- `CL-b` Lamps draw you to the doors.
  - **Shows:** A village square with crows, lamps and curly timber houses.
  - **Look:** Sage and grey-blue watercolour with fine brown ink detail; near-black plant silhouettes along the entire bottom; glowing yellow windows; birds as solid black shapes; soft pale distance.

**Good for** Night journeys: 2A3, 3A3, 4A3.

#### Space and layout

- `CL1` **Dark foreground frame:** Place near-black foreground plants, rocks or fences along the bottom and sides as silhouettes (foreground framing).
- `CL2` **Pale distance:** Let the distance dissolve into glowing mist, paler and bluer with each layer (atmospheric perspective).

#### Colour

- `CL3` **Cool world, warm lamps:** Paint the world in cool teal, sage and grey-blue, with only a few small warm yellow lights and one red accent.

#### Surface and paint

- `CL4` **Storybook watercolour:** Paint like an old illustrated fairy-tale book: granular watercolour with fine brown ink drawing on houses and trees.

#### Figures

- `CL5` **Small luminous heroine:** Keep characters small, delicate and slightly glowing.

#### Detail

- `CL6` **Curling woodwork:** Give houses bulging timbers, curved doorways and curling carved wood.

#### Mood

- `CL7` **Enchanted hush:** The mood is an enchanted, slightly eerie fairy tale.

#### Keep out

- `CL-X1` flat midday light
- `CL-X2` strong warm colour everywhere
- `CL-X3` on-screen interface, bars or icons

Read more and picture source: [Child of Light on Steam](https://store.steampowered.com/app/256290/)

## Beyond watercolour

### HM: Hayao Miyazaki

Japan. Character drawings are flat **cel** colour. The backgrounds use poster colour, an opaque water-based paint like **gouache**, so they sit close to your watercolour world.

#### Reference pictures

- `HM-a` *My Neighbor Totoro* (1988): a child, tall grass and a towering summer sky.
  - **Shows:** A small girl in tall grass before a steep roof and summer clouds.
  - **Look:** Low viewpoint: thick painted grasses in layered greens fill the lower third, each blade a tapered opaque stroke. Deep saturated blue sky, soft white cumulus with blue shadow, dark leaf canopy in one top corner. Flat-coloured small figure in pink centred against the sky.
- `HM-b` *Totoro*: the Catbus pulls up at the bus stop.
  - **Shows:** A many-windowed creature-bus arriving at a night bus stop.
  - **Look:** Night scene in browns and near-black with a warm amber glow from many windows and a hard-edged translucent wedge of headlight across the frame. Large flat rounded forms with one shadow tone and thin outline; dry-brushed foreground grass catching light.
- `HM-c` *Totoro*: green light in the undergrowth.
  - **Shows:** A creature asleep in a hollow among ferns and flowers, seen from above.
  - **Look:** Top-down view into a mossy hollow: concentric greens from black-green to lime, a pool of soft light in the middle. Every fern frond and small flower painted individually in opaque colour round the edges, framing the resting figure.
- `HM-d` *Spirited Away* (2001): the train across the water, a famous quiet scene.
  - **Shows:** A two-car train crossing flooded flats under evening cloud.
  - **Look:** Low level horizon, long horizontal subject dead centre with its mirror reflection. Big brushy clouds in apricot, rose and violet against periwinkle blue, painted opaquely with soft edges. Still, empty, symmetrical.
- `HM-e` *Spirited Away*: No-Face’s feast.
  - **Shows:** A feast: heaped dishes in front of a dark masked figure in a bath.
  - **Look:** Foreground packed edge to edge with food, each item outlined and shaded with one tone and a highlight: reds, golds, greens. A single large dark shape dominates the middle against a pale warm wall painted with a flat decorative pine.
- `HM-f` *Spirited Away*: Chihiro faces No-Face.
  - **Shows:** A girl facing a tall dark masked spirit indoors.
  - **Look:** Strong scale contrast: a huge dark translucent mass curving over a small figure in coral red. Pale gold background with painted pine and soft lamp glows; fine vertical streaks over the wall. Quiet, tense, much plain space between them.
- `HM-g` *Ponyo* (2008): a leap against piled clouds.
  - **Shows:** A girl leaping to meet a boy on a coast road under big clouds.
  - **Look:** Bright, childlike, pencil-textured painting: cobalt-to-cyan sky, plump clouds with soft crayon-like edges, grass in quick strokes. Figures in flat coral, yellow and green with thin coloured line, caught mid-air on a diagonal.
- `HM-h` *Ponyo*: a swarm of tiny bubbles. A hand-drawn **particle effect**.
  - **Shows:** A small ship and a great bubble in a churning swarm of little spheres underwater.
  - **Look:** Deep navy field; thousands of small outlined circles in pale blues sweep in a curve (a hand-drawn particle effect), flecks of fish scattered above. One iridescent sphere of green, gold and violet glows at the centre with a white highlight.
- `HM-i` *Princess Mononoke* (1997): the Forest Spirit in shafts of light.
  - **Shows:** A great antlered forest spirit standing in a shaft of light between huge trunks.
  - **Look:** Deep olive and moss framing on both sides, richly textured bark and moss in opaque dabs; a central opening of hazy yellow-green light with upright glowing flecks. The subject is a soft silhouette inside the light. Strong depth and reverent stillness.
- `HM-j` *Howl’s Moving Castle* (2004): the castle among clouds.
  - **Shows:** A patchwork walking castle against blue sky and cloud.
  - **Look:** One intricate, crowded mechanical mass, hand-painted with rust, slate and terracotta detail and small greenery, set against simple deep blue sky and huge billowing white clouds. High contrast between busy object and open sky.
- `HM-k` *Howl*: falling stars.
  - **Shows:** A young woman under a night sky of falling stars.
  - **Look:** Saturated ultramarine sky with tiny dots; long tapering blue-white light trails on a shared diagonal ending in star-shaped glints. Figure in flat muted colour with cool rim light, placed to one side looking across the frame.
- `HM-l` *Kiki’s Delivery Service* (1989): lying in the grass, watching the sky.
  - **Shows:** A girl lying on grass with a radio, seen from above.
  - **Look:** Directly overhead view. Figure makes a relaxed diagonal across a field of dark green painted with thousands of short blade strokes and tiny flowers. Flat clean character colour in dusty pink and grey-green with two small red accents.

**Good for** Everyday adventures with weather and food: 2A2, 2C2, 3C1, 4A3.

#### Figures

- `HM1` **Flat clean characters:** Draw characters with a clean, even, thin coloured outline and flat cel colour with one simple shadow tone.

#### Surface and paint

- `HM2` **Opaque painted backgrounds:** Paint backgrounds in matt, opaque poster colour or gouache, brushy and richly detailed, in contrast to the flat characters.

#### Colour

- `HM3` **Clear summer colour:** Use clear, fresh colour: deep cobalt sky, many distinct greens, one red or yellow on the character.

#### Detail

- `HM4` **Towering clouds:** Build big sculpted cumulus clouds with soft painted edges and blue-violet undersides.
- `HM5` **Wind:** Make wind visible: grass, hair, clothes and leaves all bend the same way.
- `HM6` **Loving small objects:** Draw food, tools and household things individually and with great care.

#### Space and layout

- `HM7` **Big sky, small person:** Place a small figure low in the frame against a huge sky or forest.

#### Light

- `HM8` **Light in the forest:** Filter soft golden-green light through foliage, with glowing motes.

#### Mood

- `HM9` **Quiet interval:** Include a still, wordless moment (ma): a character simply watching, waiting or resting.

#### Keep out

- `HM-X1` copying any existing film character or creature
- `HM-X2` glossy 3D shading
- `HM-X3` thick black outlines

Read more and picture source: [Studio Ghibli’s free stills](https://www.ghibli.jp/info/013344/) · [On ma](https://www.studiobinder.com/videos/miyazaki-moments-of-silence/)

### KO: Kazuo Oga

Japan. The art director behind the forest in *Totoro*, and the best teacher of backgrounds here.

#### Reference pictures

- `KO-a` A background for *Only Yesterday*.
  - **Shows:** A wet yard, stone-lined water channel, wooden house and trees after rain.
  - **Look:** Muted, humid greens and slate. Reflections painted as vertical soft strokes on wet ground; leaves as countless small opaque dabs; weathered planks in warm grey-brown. A channel and plank bridge lead inward; the far trees fade into pale mist.
- `KO-b` Trees and sky by Oga.
  - **Shows:** Old trees beside a road and shrine, a wooded village, a misty valley.
  - **Look:** Sunlit studies: deeply textured bark in many browns, foliage clumped as dabs from dark core to yellow-lit edge, pale blue sky with scumbled cloud, and a final valley almost wholly in soft blue layers.
- The paints.

**Good for** Rural settings at any time of day: 1A3, 3A3, 3C3, 2C3.

#### Surface and paint

- `KO1` **Transparent-looking poster paint:** Paint in water-thinned poster colour: a soft wet-on-wet base, then crisp small opaque dabs for leaves and stones.

#### Colour

- `KO2` **Many greens:** Use many closely related greens, from blue-black shade to yellow-lit leaf, with moss and weathered wood browns.

#### Space and layout

- `KO3` **Atmospheric depth:** Make each more distant layer paler, bluer and softer (atmospheric perspective).
- `KO6` **Path into the picture:** Lead the eye along a stream, path or plank into the middle distance.

#### Light

- `KO4` **Humid overcast light:** Light rainy scenes with soft silver light, wet reflections on paving and water, deep shade under eaves.

#### Detail

- `KO5` **Weathered detail:** Show age: plank walls, mossy stones, rusty drums, crates, weeds in cracks.

#### Mood

- `KO7` **Remembered place:** The mood is a real place remembered fondly, humid and alive.

#### Keep out

- `KO-X1` clean new surfaces
- `KO-X2` flat single-tone fills
- `KO-X3` fantasy colours

Read more and picture source: [Animation Obsessive on Oga](https://animationobsessive.substack.com/p/what-kazuo-oga-thinks-about-when)

### MS: Makoto Shinkai

Japan. *Your Name* (2016), *The Garden of Words* (2013). The furthest from watercolour, included for its light.

#### Reference pictures

- `MS-a` *Your Name* (poster): the sky is the subject.
  - **Shows:** A film poster: two students standing under a comet (ignore the lettering).
  - **Look:** Saturated cobalt sky filling most of the frame, towering white clouds, a long luminous streak and star-shaped glint, small slender figures low in the frame with bright rim light, crisp city detail below.

**Good for** Dramatic skies at dawn and dusk: 2C2, 4C1, 5C2.

#### Colour

- `MS1` **Luminous sky:** Make the sky the main subject: saturated cobalt to pale cyan with brilliant white, pink-edged clouds.

#### Light

- `MS2` **Bright glints:** Add star-shaped glints, streaks of light and strong rim light on hair and shoulders.

#### Detail

- `MS3` **Precise city detail:** Render buildings, wires and reflections with fine, accurate detail.

#### Figures

- `MS4` **Slender characters:** Draw slender, realistic-proportioned characters with fine line and two-tone shading.

#### Space and layout

- `MS5` **Low viewpoint:** Use a low viewpoint so the sky fills most of the frame.

#### Mood

- `MS6` **Longing:** The mood is wistful and cinematic.

#### Keep out

- `MS-X1` any lettering, titles or dates
- `MS-X2` muddy colour
- `MS-X3` rough paper texture

Read more and picture source: [Director interview, BFI](https://www.bfi.org.uk/news-opinion/sight-sound-magazine/interviews/your-name-makoto-shinkai-young-adult-body-swap-romance)

### MB: Mary Blair

United States. Disney’s colour designer in the 1940s and 50s. Her concept paintings are in **gouache** and watercolour.

#### Reference pictures

- `MB-a` Landscapes as pattern and colour.
  - **Shows:** Four paintings: a winding river, waterfalls, blossom trees, rain in a forest.
  - **Look:** Four limited schemes in matt opaque paint: blue ribbon on black-green; grey-white falls between black rocks under red sky; lilac blossom on coral; rain lines on deep teal. Shapes are flat, repeated and rhythmic.
- `MB-b` Concept art for *Cinderella*.
  - **Shows:** A carriage and horses racing from a distant castle at night.
  - **Look:** Black-blue sky with speckled stars; pink-white glowing castle; horses and carriage as a few swift translucent pale-blue strokes with thin black line; long streaming cloud shapes drive the eye sideways.
- `MB-c` Concept art for *Alice in Wonderland*.
  - **Shows:** Four paintings of a girl among giant flowers, a forest house and a tea table.
  - **Look:** Riotous saturated colour on dark grounds; flat cut-out-like shapes with dry chalky texture; oversized leaves and flowers; a tiny pale figure as anchor; dense patterned crockery piled into a triangle.

**Good for** Bold, graphic children’s stories: 1B1, 2B2, 2B3, 5A3.

#### Surface and paint

- `MB1` **Matt gouache shapes:** Paint with flat, matt, opaque gouache shapes with soft chalky brush texture and crisp edges.

#### Colour

- `MB2` **Surprising colour:** Use bold unexpected colour: coral skies, violet trees, ink-blue ground, acid-yellow accents.
- `MB3` **Glow on dark:** Set pale luminous shapes against near-black or deep blue.

#### Figures

- `MB4` **Simple geometric forms:** Reduce people, trees and animals to simple tapered geometric shapes (flat shapes).

#### Space and layout

- `MB5` **Flat decorative space:** Ignore perspective: rivers, fields and paths become ribbons and stripes going up the picture.

#### Detail

- `MB6` **Repeated pattern:** Repeat blossoms, rain strokes, leaves or cups into rhythmic pattern.

#### Line

- `MB7` **Line as accent:** Add only a few quick, thin, elegant lines on top of the shapes.

#### Keep out

- `MB-X1` realistic shading
- `MB-X2` naturalistic colour
- `MB-X3` outlines round everything

Read more and picture source: [Animation Obsessive on Blair](https://animationobsessive.substack.com/p/when-a-film-doesnt-look-like-its)

### EE: Eyvind Earle

United States. Background design for *Sleeping Beauty* (1959), modelled on medieval tapestry.

#### Reference pictures

- `EE-a` *Sleeping Beauty* (poster; the backgrounds themselves are more striking).
  - **Shows:** A film poster with many characters (ignore the lettering).
  - **Look:** Flat bright mid-century poster painting: turquoise ground, crisp small figures arranged round the edge, long pointed shapes and fine decorative detail.

**Good for** Grand legends: 2B2, 4A1, 5A3, 5B1.

#### Space and layout

- `EE1` **Tapestry layout:** Compose like a medieval tapestry: flat, dense, with strong verticals and everything sharp from front to back.

#### Figures

- `EE2` **Squared tall trees:** Stylise trees and rocks into tall, narrow, squared and faceted forms.

#### Detail

- `EE3` **Fine ornament on big shapes:** Cover large simple shapes with very fine, regular leaf and flower ornament.

#### Colour

- `EE4` **Jewel tones:** Use turquoise, sapphire, violet and gold with sharp value contrast.

#### Line

- `EE5` **Crisp hard edges:** Keep every edge hard and precise.

#### Keep out

- `EE-X1` soft blurry washes
- `EE-X2` rounded cuddly shapes
- `EE-X3` empty backgrounds
- `EE-X4` lettering or poster layout

Read more and picture source: [D23 on the art](https://d23.com/sleeping-beauty-stunning-art/)

### LR: Lotte Reiniger

Germany. *The Adventures of Prince Achmed* (1926), made with cut card **silhouettes**. It is a close relative of Thai shadow puppetry (**nang yai**).

**Good for** Puppet-style stories: 1C3, 4B1, 5A1, 5B2.

#### Surface and paint

- `LR1` **Black paper on tinted light:** Make everything a hand-cut black paper silhouette laid over a single flat tinted background (amber, rose or blue-green).

#### Line

- `LR2` **Scissor lace:** Cut very fine lacy detail into hair, leaves, clothes and architecture with sharp scissor points.

#### Figures

- `LR3` **Jointed limbs:** Pose figures like jointed puppets in clear profile, with thin elegant limbs and exaggerated hands.

#### Space and layout

- `LR4` **Layered tracing paper:** Show distance with layers of thinner translucent paper in paler tints.

#### Mood

- `LR5` **Fairy-tale theatre:** The mood is an antique fairy-tale picture show.

#### Keep out

- `LR-X1` any painted detail inside the black shapes
- `LR-X2` outlines
- `LR-X3` modern objects unless the scene asks

Read more and picture source: [Wikipedia](https://en.wikipedia.org/wiki/The_Adventures_of_Prince_Achmed)

## Thai artists and traditions

### PN: Payut Ngaokrachang

Thailand. *The Adventure of Sudsakorn* (1979), from Sunthorn Phu’s epic *Phra Aphai Mani*. Thailand’s only feature film animated on **cels** (hand-painted clear sheets), according to M+ museum.

#### Reference pictures

- `PN-a` Sudsakorn riding the dragon horse.
  - **Shows:** A small boy riding a dragon-headed creature over the sea.
  - **Look:** Vintage hand-painted cel look: bold dark outline, flat warm skin with one shadow tone, ornate black, red and purple dragon head with curling flame shapes, hazy mottled sky and ink-blue water, slight film grain.

**Good for** Heroic children’s legends: 3A1, 3B2, 4A1.

#### Figures

- `PN1` **Mid-century cartoon figures:** Draw chubby, rounded mid-century hand-drawn cartoon figures with a clean dark outline and flat cel colour.

#### Line

- `PN2` **Ornate creatures:** Give mythical creatures flame-like manes, curling kranok edges, scales and bright eyes in much finer detail than the people.

#### Surface and paint

- `PN3` **Soft painted sky:** Behind the flat characters paint a soft, mottled, hazy sky and simple sea.

#### Colour

- `PN4` **Vintage print colour:** Use slightly faded vintage film colour: deep red, purple, ink blue, warm skin and cream, with light grain.

#### Detail

- `PN5` **Traditional costume:** Dress characters in traditional Thai topknots, waist cloths and gold ornaments.

#### Keep out

- `PN-X1` modern digital gloss
- `PN-X2` realistic anatomy
- `PN-X3` neon colour

Read more and picture source: [M+ museum](https://www.mplus.org.hk/en/cinema/animation-pioneers-in-asia/thailand-the-adventure-of-sudsakorn/)

### HV: Hem Vejakorn (เหม เวชกร)

Thailand, 1904 to 1969. Painter and illustrator of novel covers, village life and literature.

#### Reference pictures

- `HV-a` From Thai literature: framing arch and gold disc. Public domain, via Wikimedia Commons.
  - **Shows:** A demon king on a throne under a gold arch, with two figures kneeling and standing.
  - **Look:** Frontal, formal composition: brilliant yellow disc inside a red-and-gold flame-edged arch; meticulous gold scale pattern on black costume; flat slate-grey and teal wall with thin gold lines; bright red carpet; smooth opaque paint and firm pale edge line.
- `HV-b` A 1964 plate: layered jungle. Public domain, via Wikimedia Commons.
  - **Shows:** A woman picking fruit in a jungle with a deer, leopard and snake.
  - **Look:** Dense engraved-style illustration: every leaf, spot and scale drawn with crisp dark line and stippling; clusters of glowing orange fruit; layered greens in front, pale open sky behind; warm, saturated, flat-lit.

**Good for** Legends and village life: 2B2, 2C3, 3A1, 5B1.

#### Line

- `HV1` **Firm engraved line:** Draw firm, clear dark outlines with fine inner hatching, like a mid-twentieth-century Thai book illustration.

#### Surface and paint

- `HV2` **Dense opaque colour:** Paint in smooth, dense, opaque colour with careful soft modelling on faces and limbs.

#### Colour

- `HV3` **Warm jewel contrast:** Use orange, golden yellow, deep green and vermilion against slate grey-blue or pale sky.

#### Space and layout

- `HV4` **Gold disc and arch:** Set the main figure before a golden disc inside an ornate flame-edged framing arch, seen straight on.

#### Detail

- `HV5` **Packed foliage:** Pack the lower picture with layered leaves of many shapes, small red flowers and animals tucked among them, each leaf drawn separately.

#### Figures

- `HV6` **Natural graceful bodies:** Give figures natural proportions and graceful, theatrical gestures, fully and modestly dressed.

#### Mood

- `HV7` **Classic storybook:** The mood is a treasured old school reader or novel cover.

#### Keep out

- `HV-X1` loose unfinished edges
- `HV-X2` nudity
- `HV-X3` signatures or lettering

Read more and picture source: [Wikipedia](https://en.wikipedia.org/wiki/Hem_Vejakorn)

### TM: Temple mural painting

Thai wall painting, the root of the Mural look.

#### Reference pictures

- `TM-a` Wat Phumin, Nan: flowing dress, firm dark outline and a warm ochre ground. [Takeaway](https://commons.wikimedia.org/wiki/File:2013_Wat_Phumin_mural_01.jpg) (CC BY-SA 3.0), Wikimedia Commons.
  - **Shows:** A woman beside a black railing, two companions watching; steps and script behind.
  - **Look:** Warm ochre plaster ground with wear; figures in pale cream with supple black outline and small faces; striped skirts in indigo, orange and black; a strong black spiked railing crossing diagonally; stairs seen without true perspective.
- `TM-b` Wat Phumin: a rock landscape used to frame the figures. [Takeaway](https://commons.wikimedia.org/wiki/File:2013_Wat_Phumin_mural_02.jpg) (CC BY-SA 3.0), Wikimedia Commons.
  - **Shows:** Two people carrying pots across a rocky landscape, onlookers above.
  - **Look:** Vertical panel of stacked lobed hills in tan and umber with heavy dark contours; dense small leaf-by-leaf trees; figures outlined finely with indigo and orange patterned cloth; no sky, no horizon.
- `TM-c` Wat Phumin: boats and figures in thin washes of colour. [Index Librorum Permissorum](https://commons.wikimedia.org/wiki/File:Wat_Phumin_2018-07-30_(26).jpg) (CC0), Wikimedia Commons.
  - **Shows:** Passengers boarding a boat by a great white creature.
  - **Look:** Mostly drawing: fine black line on cream plaster with sparse washes of brick red, grey-blue and ochre; repeated round heads; the boat a single bold red curve; flat stacked space.
- `TM-d` Mural at Wat Mahaphruettharam, Bangkok: buildings and trees seen from above on a dark ground. [กสิณธร ราชโอรส](https://commons.wikimedia.org/wiki/File:Mural_Painting_of_Wat_Mahaphruettharam.jpg) (CC BY-SA 3.0), Wikimedia Commons.
  - **Shows:** A temple wall of pavilions, a bridge and clouds (photographed in glare).
  - **Look:** High slanted view of many tiny ornate pavilions in red, white and gold scattered on a deep blue-green ground with soft cloud masses; rows of small flying figures; a decorated bridge along the bottom.

**Good for** Retellings of classics: 2B2, 4A1, 4B3, 5B1.

#### Surface and paint

- `TM1` **Aged plaster:** Paint directly on warm, stained, cracked plaster with pigment rubbed thin in places.

#### Line

- `TM2` **Supple drawn outline:** Draw figures with a supple, thin black outline, visible even where no colour was laid.

#### Colour

- `TM3` **Ochre northern scheme:** In the northern Thai manner, use ochre ground, indigo, vermilion, black and white.
- `TM4` **Dark temple scheme:** In the central Thai manner, use a deep blue-black and green ground with small red-and-gold pavilions.

#### Space and layout

- `TM5` **Bird's-eye scenes:** Show many small buildings and figures from a high slanted view (oblique projection), each in its own pocket of space.
- `TM6` **Landscape as frame:** Use bands of lobed rocks, trees and walls to separate one event from the next.

#### Figures

- `TM7` **Everyday gestures:** Show villagers with round pale faces, fine brows and lively everyday gestures, in striped wrap skirts and shoulder cloths.

#### Detail

- `TM8` **Iron fences and stripes:** Add rhythmic fences, stairs, plank lines and striped textiles.

#### Keep out

- `TM-X1` deep realistic perspective
- `TM-X2` cast shadows
- `TM-X3` bright digital colour
- `TM-X4` handwritten script or lettering

Read more and picture source: [Siamese Buddhist murals, Royal Thai Embassy](https://seoul.thaiembassy.org/en/content/take-a-closer-look-at-siamese-buddhist-murals) · [Thailand Foundation booklet (PDF)](https://www.thailandfoundation.or.th/wp-content/uploads/2023/12/Thai-Traditional-Painting.pdf)

## App effects from the first review

These are for the app’s code, not for Gemini.

Pick by name or number. “Small” is a focused change, “Medium” needs testing on phones, “Large” means new artwork. All moving effects should switch off with your app’s existing setting and the phone’s reduced-motion setting, and tappable words must stay the clearest thing on screen.

1. **Colour returns as you learn** (From Gris · Medium job). A place starts as pale sketch and fills with colour as you learn its words. Say: “Start each area **desaturated** and let **washes** flood back in with progress.”
2. **Ink-bloom transitions** (From Gris, Te Wei · Medium job). Tap a shop and the new room spreads outwards from your finger like paint on wet paper. Say: “Change scenes with a **bloom** from the tap point.”
3. **Gold-leaf stamp** (From Temple murals · Small job). A small square of gold presses on, catches the light and settles when you learn something. Say: “Reward with a **gold leaf** stamp that **glints** once.”
4. **Unfinished edges** (From Takahata, Renner · Small job). Scenes fade into bare paper at the border. Say: “Add a **paper-white vignette** with a **dry-brush** edge.”
5. **One sheet of paper** (From Ōkami, Cartoon Saloon · Small job). A faint paper texture over everything, so figures and backgrounds feel painted together. Say: “Put **paper grain** and a little **granulation** over the whole picture.”
6. **Seasonal drift** (From Miyazaki · Small job). Golden-shower blossom in April, leaves in the cool season, butterflies after rain, across every area. Say: “A **particle effect** that follows the calendar, sparse, on two **depth layers**.”
7. **A gust of wind** (From Miyazaki · Medium job). Now and then one breeze crosses the picture: grass, washing and palms bend in turn. Say: “Send an occasional **wind wave** across the scene.”
8. **Quiet moments** (From Miyazaki · Small job). If you pause, a cat stretches or a buffalo flicks an ear. Say: “Add **ma**: rare idle animations when nothing is being tapped.”
9. **Living line** (From Kaguya, Ernest · Medium job). Outlines of people shimmer very slightly, as hand-drawn animation does. Say: “Give characters a gentle **boiling line**.”
10. **Sinthao wipe** (From Temple murals · Small job). A gold zigzag band sweeps across between story chapters. Say: “Use a **sinthao** **wipe** between chapters.”
11. **Shadow-puppet stories** (From Reiniger, nang yai · Large job). Folk tales and flashbacks told in lacy black cut-outs on a glowing wash. Say: “Tell this story in **silhouette**, **nang yai** style.”
12. **Kranok in nature** (From Cartoon Saloon · Large job). Clouds, ripples and tree crowns curl into Thai flame patterns. Say: “Redraw clouds and water with **kranok** **ornament**.”
13. **Frame of leaves** (From Dordogne, Child of Light · Small job). Soft, dark banana leaves at the corners move faster than the scene as you drag. Say: “Add **foreground framing** on its own **parallax** layer.”

## Glossary

### Paint and paper

- **rim light:** A thin bright edge of light round a figure, as if lit from behind.
- **hex code:** A colour written as # and six characters, such as #C73E22, so software can match it exactly.
- **transparent:** Paint thin enough for the paper or colour underneath to show through.
- **wash:** A thin, watery layer of colour that lets the paper show through.
- **wet-on-wet:** Painting onto paper or paint that is still wet, so colours spread softly.
- **bloom:** The frilly-edged patch where water pushes into drying paint.
- **bleed:** Colour running past its outline or into its neighbour.
- **granulation:** Speckles left as pigment settles into the paper’s hollows.
- **paper grain:** The bumpy texture of the paper itself.
- **dry brush:** A nearly empty brush that leaves a broken, scratchy stroke.
- **transparent:** Paint you can see through, the opposite of opaque.
- **gouache:** Opaque water-based paint: flat, matt colour that can cover what is under it.
- **texture:** Visible surface variation that stops a colour being perfectly flat.
- **woodblock print:** A picture stamped from carved wood, with slightly uneven ink.
- **ink wash:** Painting with diluted ink in shades from pale to black.
- **sumi-e:** The Japanese name for ink-wash painting.
- **gold leaf:** Very thin real gold pressed onto a surface.

### Line and shape

- **broken line:** An outline with deliberate gaps.
- **loose line art:** Sketchy outlines that do not join exactly.
- **calligraphic line:** A line that swells and tapers like handwriting with a brush.
- **flat shapes:** Areas of colour with no shading to make them look solid.
- **shape language:** Using round, square or pointed shapes to suggest character.
- **silhouette:** A solid dark shape read by its outline alone.
- **ornament:** Decorative pattern.
- **pattern:** A shape repeated to make decoration.
- **kranok:** The flame-like curl used throughout Thai decorative art.
- **nang yai:** Thai large shadow puppetry with cut leather figures.
- **sinthao:** The zigzag band that separates scenes in Thai murals.
- **cel:** A clear sheet with a character painted on it; also the flat-colour look this gives.

### Colour and space

- **limited palette:** Only a few colours, used on purpose.
- **colour key:** The overall colour mood chosen for one scene or time of day.
- **coloured shadows:** Shade painted violet, blue or teal in place of grey.
- **desaturated:** Colour drained towards grey.
- **monochrome:** Shades of a single colour.
- **negative space:** Area deliberately left empty.
- **paper-white highlights:** Bright spots made by leaving paper unpainted.
- **paper-white vignette:** The picture fading to bare paper round its edges.
- **atmospheric perspective:** Far things look paler, bluer and softer.
- **perspective:** The method of making a flat picture look deep.
- **flat perspective:** Depth shown by stacking and overlapping, with no vanishing point.
- **flat composition:** A layout arranged like a design on a surface.
- **oblique projection:** Buildings drawn at a slant with parallel lines staying parallel.
- **foreground framing:** Near objects at the edges that lead the eye inward.
- **framing arch:** An arch or halo drawn round the important figure.

### Movement and code (web terms included)

- **particle effect:** Many small moving things (petals, rain, sparks) generated by a short program, each with its own random path. The program is often called a particle system.
- **parallax:** Layers sliding at different speeds so near things move more than far ones.
- **depth layers:** Separate sheets of the picture stacked front to back.
- **boiling line:** Outlines that wobble because each frame is drawn slightly differently.
- **wind wave:** Things swaying one after another as a gust passes.
- **ma:** A Japanese idea: the meaningful pause.
- **wipe:** A transition where one scene is swept off by the next.
- **glints:** A brief flash of light off a shiny surface.
- **colour returns:** Colour being restored to a drained picture as a reward.
- **lens flare:** Streaks and rings that bright light makes in a camera lens.

## About the pictures and sources

The pictures on the page belong to their studios, publishers and artists, and were collected for private study. Take ideas from them, not artwork, into the app.

Descriptions of technique rest partly on critics and newsletters, not on studio production notes. The feature wording, picture descriptions and colour codes are Claude’s own, written from looking at the stills; the colour codes are suggestions, not measured from any picture.
