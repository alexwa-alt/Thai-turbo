# Thai Turbo

A personal web app for learning Thai, designed around second-language acquisition (SLA) research. Hosted on GitHub Pages.

## Activities (planned)

| Activity | Thai | SLA principle |
|---|---|---|
| **Words** | คำศัพท์ | Spaced retrieval practice — systematically filling gaps in high-frequency everyday vocabulary (colours, animals, food…) |
| **Listen** | ฟัง | Comprehensible input (Krashen's "i+1") — audio pitched just above current level |
| **Speak** | พูด | Pushed output (Swain) — shadowing and prompts that force production and expose gaps |
| **Read & Tones** | อ่าน | Focus on form — explicit work on script and tone rules, which Thai learners rarely acquire implicitly |

## Alphabet trainer (`alphabet/`)

Linked from the **Read & Tones** tile. Pedagogy:

- **Small start, slow growth**: begins with 4 letters. A new letter unlocks only when *every* current letter is secure in *every* skill, recent accuracy (last 15) is at least 85%, and at least 8 answers have passed since the last new letter.
- **Multiple dimensions per letter**: each letter climbs a ladder of skills, easiest to hardest. Each skill unlocks once the previous one is secure (2 correct in a row):
  1. *Letter → sound* (recognition; letters sharing a sound never appear together)
  2. *Letter ↔ Thai name* (ม ↔ *mor máa*, either direction; consonants only)
  3. *Spot it* (find every copy in a grid of look-alikes drawn in looped, loopless and serif fonts: visual discrimination and real-world transfer)
  4. *Trace it* (draw over a faint guide: motor memory of the shape)
  5. *Sound → letter* (the sound only, no keyword or picture)
  6. *Say it aloud* (see the letter, say its Thai name out loud, reveal, self-check: spoken production)
  7. *Write from memory* (given sound + Thai name, draw it with no guide: full production)
  8. *Listen → letter* (audio only; needs a Thai text-to-speech voice on the device)
- **The English is a fading hook, never a target**: the keyword picture and its English meaning (🐴 ม้า máa means "horse") appear only in small print next to the Thai keyword, and disappear once the Thai name is secure. No question asks for the English, so learners don't end up remembering "horse" instead of *mor máa*.
- **Drawing is marked automatically** (`alphabet/draw.js`): drawing and reference are thinned to centre-line skeletons and compared by distance. The average distance checks the overall shape; the largest distance catches a missing or extra part (a tail, a head on the wrong side). In write mode size and position don't matter. The learner always sees the correct letter overlaid in green and can overrule a "wrong".
- **Reading syllables**: once secure mid/low-class consonants and long vowels are available, decoding questions appear (มา → maa), with meanings for real words and a note when a vowel is written before the consonant.
- **Spaced repetition per letter-and-skill**: correct answers push the item further away (2 → 4 → 7 → 12 → 20 → 35 turns); a wrong answer brings it back after 2.
- **Confusables**: look-alike letters (บ/ป, ด/ค…) are introduced far apart, then used as deliberately tricky distractors.
- **Visible progress**: the top strip shows each letter's state (tap one to review it and see which skills are secure), and a line shows what is needed before the next letter unlocks.
- Teaching order and letter data: `alphabet/letters.js`. Tuning constants: top of `alphabet/alphabet.js`. Progress is saved in the browser (localStorage); progress from the first version is carried over.

## Structure

Plain HTML + CSS, no build step. `index.html` is the landing menu; `css/style.css` holds all styling.

## Publishing

Settings → Pages → Source: *Deploy from a branch* → choose the branch and `/ (root)`.
