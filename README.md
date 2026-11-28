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

- **Small start, adaptive growth**: begins with 4 letters; a new one unlocks only when recent accuracy is at least 80% *and* at most one letter is still shaky (fewer than 2 correct in a row).
- **Spaced repetition**: each correct answer pushes a letter further away (2 → 3 → 5 → 9 → 15 → 25 turns); a wrong answer brings it back after 2 cards.
- **Keyword mnemonics**: each consonant comes with its traditional keyword (ก ไก่ chicken 🐔), so same-sound letters (ข / ค) can be told apart.
- **Interleaving and confusables**: vowels mixed in early so syllables can be read soon; look-alike letters (บ/ป, ด/ค…) are introduced far apart, then used as deliberately tricky wrong answers.
- **Two directions**: once a letter is secure it is sometimes tested in reverse (sound → letter), which is harder recall.
- Teaching order and all letter data live in `alphabet/letters.js`; tuning constants are at the top of `alphabet/alphabet.js`. Progress is saved in the browser (localStorage).

## Structure

Plain HTML + CSS, no build step. `index.html` is the landing menu; `css/style.css` holds all styling.

## Publishing

Settings → Pages → Source: *Deploy from a branch* → choose the branch and `/ (root)`.
