# Making Tales art more cheaply

Tests run on 1 January 2027, using story 1A2 (the little buffalo) as the quality mark. Scripts and comparison pictures are in [`trials/storybook/cost-tests/`](../../trials/storybook/cost-tests/).

**Result:** a mix of Google’s mid-priced picture models and a little code gets very close to the book’s quality, for about a third of the price. This was judged by eye by Claude. On 1 January 2027 the owner asked for it to be added to the storybook skill.

![The same page made four ways](../../trials/storybook/cost-tests/scenes-compared.jpg)

## The recipe

**Order through Google’s Batch API by default** (the owner’s rule, 2 January 2027). It is about half the price of the on-demand prices below. How to do it is in [`pictures.md`](../../.claude/skills/new-storybook/pictures.md#order-through-the-batch-api-the-default).

The working instructions, including when to retry and when to use the expensive model, are in the skill’s [`pictures.md`](../../.claude/skills/new-storybook/pictures.md).

| Piece | Made with | About, each |
|---|---|---|
| Sun, moon, ripples, fireflies, splashes, shadows, time-of-day tint, movement | Code | free |
| Plants, jars, mud and other props | One **prop sheet**: eight items in one picture, then cut apart (`gemini-nano-banana-3`, 2K) | US$0.065 a sheet |
| Backgrounds | `gemini-nano-banana-3`, 2K | US$0.07 |
| Characters and their poses | `gemini-nano-banana-2.1`, 1K, with the approved character as reference | US$0.043 |
| Only if a main character fails twice | `gemini-3-pro-image` | US$0.14 |

Order of work:

1. Look in `story-assets/` first. Reuse costs nothing (tell the owner about each reuse).
2. Make each main character once and get it approved. Every later pose starts from that picture.
3. Make one background, then edit it for other places and times of day.
4. Make one or two prop sheets.
5. Put the page together in code.

**Cost of a book the size of 1A2** (an estimate): 5 backgrounds, 15 character pictures and 2 prop sheets come to about US$1.10, or about US$1.40 if a quarter need redoing. 1A2 itself cost about US$3.90. By Batch API the same book would be about half that.

## The Batch API trial (2 January 2027)

Story 4C1, using `trials/storybook/batch.py`. Google’s price page gave US$0.0168 for a 1K picture from `gemini-nano-banana-2.1` and US$0.0252 for a 2K one from `gemini-nano-banana-3`. Of the three keys only the third was accepted: the first had no prepaid credit and the second failed Google’s account check. The whole book, with its later additions, took 50 pictures, about US$1.18 for the pictures, each round in about half an hour or less. Four were redone; why is set out in the [watercolour and ink guide](watercolour-ink-guide.md). Edits came back lined up with their originals.

## What each test showed

| Test | Finding |
|---|---|
| Standing calf from the original reference crop | All four cheaper models were close to the book. An easy test, because the reference already shows the calf |
| New poses (lying down, muddy) | Banana 2.1 and Banana 3 hold the character and the style. Flash Lite is usable but flatter |
| A new character (elephant) | Banana 2.1 and Banana 3 stand beside `gemini-3-pro-image` at under a third of the price. 2.1 sits closest to the calf’s look |
| Background | Banana 3 is as good as the original. Flash Lite lost the rice paddies |
| Prop sheet | Banana 3 gave eight clean, matching pieces in one request. Flash Lite’s came with pink edges |
| Code drawing | Lily pads and distant greenery pass when small. Grass looks stiff. Mud, jar, palm and background are clearly worse |

Flash Lite is **not** worth using: it charges the same for the picture itself as the two Banana models, so it saves only about 1 cent each.

![Characters compared](../../trials/storybook/cost-tests/characters-compared.jpg)

![Painted art against code drawing](../../trials/storybook/cost-tests/code-compared.jpg)

## Not tested

- Styles other than watercolour.
- Blinks and walking frames made by editing a picture.
- The outline and paint-in step (`cut.py`) on the new pictures.
- A whole book.
- Each test was run once, so how often a picture needs redoing is not known.

## Running the tests again

    GEMINI_KEY_VAR=GEMINI_API_KEY3 python3 trials/storybook/cost-tests/run.py RAWDIR   # about US$1
    node trials/storybook/cost-tests/render.js RAWDIR                                  # code drawings, free
    python3 trials/storybook/cost-tests/compose.py RAWDIR OUTDIR                       # the four pages, free

`GEMINI_KEY_VAR` is the name of the variable holding the key, never the key itself. On the day, only the third key could make pictures: the first had no prepaid credit and the second was over its limit.

Prices are from [Google’s price list](https://ai.google.dev/gemini-api/docs/pricing) on the day, worked out from the tokens each request used (`trials/storybook/api-usage.csv`).

## Paper theatre (2B2)

The cheap models held the paper theatre look: `gemini-nano-banana-2.1` for the two lead anchors, `gemini-nano-banana-3` for parts sheets, props and scenery. The book used 19 pictures (including two trial wide strips), about US$1.30 at the prices above, with one parts sheet redone. Parts sheets make a jointed character for the price of one picture. Reading the table above, this also covers “styles other than watercolour” for T.
