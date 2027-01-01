# Gemini API spend

`gem.py` adds a line to `api-usage.csv` for every request. Lines without a time were filled in by hand for requests made before logging started, so they have no token counts.

Price used: gemini-3-pro-image, about US$0.134 per 1K or 2K picture (4K US$0.24), from Google's pricing page, checked December 2026. Batch requests are listed at half price. Check the live page and your Google billing before budgeting: https://ai.google.dev/gemini-api/docs/pricing

## Page 1 so far
- 14 pictures returned, about US$1.90.
- 6 of them are in use. 8 were test edits or rejects.
- Also 6 requests through an earlier route that made a picture but failed to return it. They may or may not have been billed.

## Rest of the book (pages 2 to 9 and the cover)
- 15 pictures, about US$2. All 15 are in use, none redone (two leftovers were cropped off).
- 14 with gemini-3-pro-image; the stilt house with gemini-3.1-flash-image (about US$0.07 to 0.10), which looks consistent with the rest.
- Whole book so far: 29 pictures, about US$3.90, plus the unreturned early requests noted above.
- What kept retries at zero: one subject per picture, a reference of the character only, and "make a completely new picture".

## Ways to spend less, to test
- Say "reference for style only, make a new picture" in every element prompt. Without it, pieces came back with old scenery and were redone.
- Do not attach a reference where none is needed.
- Make blinks and other small changes in code where possible.
- Reuse pieces (calf, Mum, grass, palm, animals) across pages and stories.
- Try the cheaper model (gemini-3.1-flash-image, listed at about half the price) for plates, grass and props.
- Use the Batch route (results within a day) for bulk runs. A forum user reports it sometimes returning and billing extra pictures, so test a small run first.

## Comparing models
The `model` column records which one made each picture. To trial another without editing the script:

    GEMINI_IMAGE_MODEL=gemini-3.1-flash-image python3 gem.py OUTNAME PROMPTFILE [references]

A fair trial reuses the same prompt and references, so keep both with each piece.

## Cheaper-model trial
Run on 1 January 2027 (about US$1, including two tiny key checks that are not in the log). Results and the suggested recipe: [tales-art-costs.md](../../docs/stories/tales-art-costs.md). `cheap.py` still rebuilds the whole 1A2 book with one model, and has not been run.
