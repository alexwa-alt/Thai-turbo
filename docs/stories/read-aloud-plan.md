# Read-aloud storybooks: draft plan

Draft of 31 December 2026. The story briefs are in [story-briefs.md](story-briefs.md).

**Since this draft:** story 1A2 is in the game, on the Tales tab (`src/76-tales.js` to `src/78-tale-practice.js`). The word check compares what was heard with the line on the device, without asking Claude. How a story is set up in the game, including how it shows who is speaking, is in [storybook-in-the-app.md](storybook-in-the-app.md).

## What it is

A shelf of illustrated storybooks, matched to the reader's speaking level. The reader reads each page aloud, either to themselves or to a Thai friend beside them. Inside a book there is only the picture, the words and, when tapped, a few small buttons.

## Decided so far

| Question | Decision |
|---|---|
| Exemplar story | 1A2, Little buffalo looks for Mum (level 1) |
| Art | Drawn with code first. Pictures made with Google's Gemini (needs a paid API key, a private password that lets a program use the service) may be compared later |
| Feedback | Speech-to-text turns the reading into words, and Claude compares them with the page |
| Screen | Landscape. Designed for phones first, then scaled up to tablets and laptops |
| Home for the exemplar | Its own private artifact (a web page hosted by Claude), separate from the game |
| Later | Published as an iOS and Android app, with permission to use the microphone |

## Stages

1. **Choose the art style** from the mock-ups in `trials/storybook/`. *(now)*
2. **Write the story** in romanised Thai, one short line or two per page, with the Thai script and English kept beside each line. A Thai speaker checks it. Dialogue and narration are written to the reader’s level from the start, with 5 to 10 new words taught before the story opens (the skill’s “Language for the level”).
3. **Illustrate every page** as still pictures. Agree these before anything moves.
4. **Design movement** page by page: what happens within the page, and how it leads into the next.
5. **Add reading aloud:** record, play back, and the word check.
6. **Test on real phones,** with a Thai friend and, if possible, a child listener.
7. **Look back** and turn the process into a reusable guide or skill (a saved set of instructions Claude follows) for the next stories.

## Art references

The mock-ups take techniques, not pictures, from [Watercolour in motion](https://claude.ai/artifact/Hw1ENWq9jAJUhJ3TCd7599):

- **Watercolour:** The Tale of the Princess Kaguya, Dordogne and Te Wei’s ink-wash films.
- **Temple mural:** the Wat Phumin murals in Nan and Hem Vejakorn.
- **Shadow puppet:** Lotte Reiniger and nang yai (described in words only there), with layered depth from Wolfwalkers and Child of Light.

## The reading screen

- One page fills the screen. Swipe or tap the edge to go on, so no arrows are needed.
- Buttons (close, English, hear it, record) appear on a tap and fade after a few seconds.
- A web page can't always take over the whole screen: iPhone browsers keep their own bars. The finished app can.
- The words sit in a quiet part of each picture, and each style has its own way of holding them.
- English is hidden at first and shown on request.

### Fitting different screens

Every picture is painted on a canvas 2000 units wide and 1200 tall. The middle 1600 × 923 is the **safe area**, which is never cut off: characters and words stay inside it. Phones trim the top and bottom; tablets trim the sides.

## How the pictures are made

Each picture is a list of brush strokes that a small program paints onto the web page. That gives:

- the picture painting itself stroke by stroke, at no extra cost;
- sharp results on any screen, from files of a few tens of kilobytes;
- the same character shapes on every page, so the buffalo stays the same buffalo.

The limit is expression: faces and poses are simpler than a human illustrator's.

## Reading aloud and feedback

1. **Friend or self.** Record a page and play it back, or just read to a friend. This always works, even with no speech service.
2. **Word check.** The browser or phone turns speech into Thai script. Claude compares that with the page and says which words came through and which to try again.

What the word check can't do:

- **It isn't a tone score.** Speech-to-text guesses the most likely word, so a wrong tone is often silently corrected. The screen must say "words heard", never "your tones were right".
- **It won't work everywhere during the exemplar.** An artifact can't use speech-to-text inside the Claude phone or desktop apps in the same way as in a browser, and Firefox has none. Before building it, we test Thai on your own phone.
- **It may struggle with short, childlike lines.** A test with real recordings will show how often it is wrong about a correct reading.

In the finished app, the phone's own speech recognition can do the same job. A service that scores tones properly can be considered later; it costs money and needs a server of our own.

## Movement (to discuss after the pictures)

The words must stay still and readable while someone is reading. So the big movement happens as a page arrives and as it leaves, with only gentle movement in between. It switches off when the phone is set to reduce motion.

| Style | Arriving on a page | Within a page | Turning to the next |
|---|---|---|---|
| Watercolour | Washes bleed outwards, then the line is drawn | Ripples, grass, a slow blink | The page dissolves like wet paint |
| Temple mural | The wall unrolls sideways, gold presses on last | Water patterns shimmer, gold glints | A zigzag band sweeps across |
| Shadow puppet | Puppets slide in on their rods | Jointed legs and heads move, lamp flickers | The lamp dims and brightens on a new scene |

## Draft page list

1. Calf wakes in long grass. Mum is gone (she is already visible in the mud).
2. Asks the duck. Into the water.
3. Asks the frog. Under the house.
4. Asks the dog. Up the path.
5. Asks the hen. Onwards.
6. Dusk. Calf sits down, sad.
7. A low call.
8. Mum was in the mud pool all along.
9. Both roll in the mud.

Level 1 characters speak about five words at a time, so the lines in the mock-ups will be shortened.

## Still open

- How readers reach the shelf and choose a book.
- Whether the calf's lines use ครับ, ค่ะ or neither (the draft uses หนู, which suits any child).
- Sound: a model reading, animal noises, music.
