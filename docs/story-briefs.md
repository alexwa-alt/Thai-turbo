# YAK_RIAN_STORY_BRIEFS v1 (machine-readable; dated 2026-12-31)

## META
feature: NEW feature in Yak Rian. Learner reads an illustrated story aloud, records it, an AI gives pronunciation/fluency feedback. Existing app code/characters are NOT binding; do not reuse the game's cast.
audience: app is 18+. `A` slot stories are for an adult to read aloud TO a child (e.g. half-Thai child), so must suit a child listener.
tiers: 1 Just starting | 2 First phrases | 3 Getting by | 4 Comfortable | 5 Advanced (match app speaking levels, src/05b-levels.js). Tier controls vocabulary+grammar difficulty ONLY. Script (romanised vs Thai letters) is independent: app substitutes Thai characters as learner learns them.
slots: A read-with-a-child | B Thai folklore | C adult life
selection: these 29 ids were marked Yes by the product owner from 45 options (checklist artifact https://claude.ai/artifact/624mqrZEv1v8Nf1AcyccFg). Original plan was 3 stories per tier; owner approved more. No selected id for 3B1, 1C1, etc. = do not write them.
status: story briefs only. NOT yet decided: scene count, art count, animation, final Thai text, level-matched vocabulary/grammar. Do those per story later.
out_of_scope_here: technical, legal, regulatory (handled separately by owner).
art_reference: artifact "Watercolour in motion" https://claude.ai/artifact/Hw1ENWq9jAJUhJ3TCd7599 (ask owner for access). Take techniques, never copy its pictures or a studio's characters.
styles (suggested, not owner-mandated; owner said style varies per story):
  WATERCOLOUR: Takahata/Renner; broken brush line, wash, paper-white vignette, quiet pauses.
  MURAL: Thai temple mural + Hem Vejakorn; gold leaf, flat oblique perspective, sinthao zigzag scene wipe, framing arch.
  PUPPET: nang yai / Reiniger; lacy black silhouettes on glowing wash.
  NATURE: Cartoon Saloon + Gris; kranok flame patterns in cloud/water/canopy, colour returning.
writing_rules: everyday spoken Thai; short lines; every line must be speakable aloud; new Thai needs native-speaker check. Romanisation must follow SPELLING in game/words.js. See CONTRIBUTING.md (avoid alcohol, politics, real monarchy, sexual content).
citation_status: citations marked SRC were seen in web-search results only; pages could NOT be opened (network allowlist). Open and confirm before relying on detail or quoting.
provenance values: NEW (invented for this app) | TRAD (retelling; see SRC).

## STORIES
### 1A2 | Little buffalo looks for Mum | tier1 | WATERCOLOUR | NEW
cast: buffalo calf; mother buffalo; duck, frog, dog, hen (one per stop).
setting: rice paddies, one day from morning to dusk, village edge.
beats: 1 calf wakes in long grass, Mum gone. 2-5 asks each animal "have you seen my mum?"; each says no and points onward (into water, under a house, up the path). Calf copies each animal's sound/movement. 6 dusk, calf sits and is sad. 7 hears low call. 8 Mum was in the mud pool all along, so muddy calf had walked past her (visible in picture from scene 1 onward, child can spot). 9 both roll in mud.
language: one repeated question+answer frame; animal names; in/under/on.
ending: warm, funny. No peril.

### 1A3 | Goodnight, house on stilts | tier1 | WATERCOLOUR | NEW
cast: small child (unnamed, any gender), grandmother, gecko (ตุ๊กแก or จิ้งจก), cat, buffalo under house, water jar, frogs, moon.
setting: wooden stilt house, evening to night.
beats: child says goodnight to one thing per scene, moving from inside the house, down the ladder view, out to the sky; lamps go out one by one; each thing answers with a small movement or sound; last is moon; grandmother says goodnight to child; child asleep. Optional: gecko keeps turning up in every scene.
language: single repeated goodnight frame + one new noun per line; soft rhythm for bedtime.
ending: calm.

### 1B1 | Frog under the coconut shell | tier1 | NATURE | TRAD-SAYING, plot NEW
SRC: saying กบในกะลา / กบในกะลาครอบ (kòp nai kà-laa [khrôp]); Royal Institute Dictionary B.E.2554: "ผู้มีความรู้และประสบการณ์น้อยแต่สำคัญตนว่ามีความรู้มาก"; https://th.wiktionary.org/wiki/%E0%B8%81%E0%B8%9A%E0%B9%83%E0%B8%99%E0%B8%81%E0%B8%B0%E0%B8%A5%E0%B8%B2%E0%B8%84%E0%B8%A3%E0%B8%AD%E0%B8%9A . No traditional narrative was found; present as a new story built on the proverb, not as a folk tale.
cast: frog; a child or a crab who lifts the shell.
beats: 1-3 frog proudly inventories his world (my floor, my sky, my one ant), declares it the biggest. 4 knocking outside; frog denies there is an outside. 5 shell lifted: huge sky, paddy, palms, mountains. 6 frog scared, ducks back. 7 peeks again. 8 meets another frog; asks what is beyond the mountain. 9 hops off; shell left as a hat/bowl.
visual: scenes 1-4 small circular dim frame; scene 5 full bleed colour.
language: big/small, have/not have, I see.

### 1B3 | Grandma's beans (Yai ka Ta) | tier1 | WATERCOLOUR | TRAD
SRC: oral cumulative tale ยายกะตา (yaai gà dtaa), anonymous. Thai PBS นิทานก่อนนอน https://www.thaipbs.or.th/program/bedtimestory/episodes/91034 ; สารานุกรมไทยสำหรับเยาวชน https://www.saranukromthai.or.th/oldchild/3159 ; painted on window panels of the ubosot, Wat Pho: https://www.silpa-mag.com/art/article_166745
canonical_chain: grandparents plant beans+sesame, grandchild guards; crow eats 7; child is scolded; child asks hunter (shoot crow) > mouse (gnaw bowstring) > cat (bite mouse) > dog > stick (hit dog) > fire > water > riverbank > elephant > gnat (แมลงหวี่). All refuse until gnat agrees to pester elephant's eyes; chain reverses; crow returns the seeds.
adaptation: replace the beating with scolding/sad faces. May shorten to 6-7 helpers for tier1 but keep order and keep gnat as smallest helper who says yes.
language: cumulative refrain "please X... no"; reversal gives heavy repetition.

### 1C3 | Power cut party | tier1 | PUPPET | NEW
cast: adult narrator, neighbours: noodle-cart aunt, old man with radio, student with guitar, family with ice cream that is melting, a dog.
setting: Bangkok soi (side street) on a hot night.
beats: 1 lights, fan, TV die. 2 dark, hot. 3 narrator lights candle, steps out. 4-7 neighbours appear one per scene, each bringing one thing (mat, fruit, music, ice cream). 8 everyone eats and sings. 9 power returns, glare; all look at each other. 10 someone switches the light off again; party continues.
visual: black silhouettes against candle-orange wash; electric light flat and cold by contrast.
language: hot, dark, have, come, eat; "do you have...?".

### 2A2 | The elephant who would not get wet | tier2 | WATERCOLOUR | NEW
cast: young elephant; mother; a small bird friend; villagers across river.
setting: river, forest edge, village festival (Loi Krathong or generic temple fair) on far bank.
beats: 1 music and lights across river; mother and herd cross. 2 calf refuses. 3-5 tries to avoid water: rickety bridge (too small), boat (sinks under him), walking round (too far). 6 bird drops something he loves (a mango) in shallows. 7 one foot, then two. 8 discovers squirting water is fun; drenches the bird. 9 crosses; arrives last; does not want to get out.
ending: gentle confidence; no forcing/mockery by adults.
language: want/don't want, can/can't, afraid, try.

### 2A3 | The lantern that lit the way | tier2 | PUPPET | NEW
cast: girl; her paper lantern (โคม); lost creatures: firefly family? (avoid overlap with 3A3: use a turtle hatchling, an old dog, a little night bird); her father.
setting: festival night by river, then dark fields.
beats: 1 girl makes lantern with father. 2 wind takes it. 3 she follows. 4-6 lantern pauses above each lost creature; girl asks where is your home; lantern leads; creature returns home. 7 now girl is lost, lantern is high and faint. 8 the three creatures' families appear and light/guide her home. 9 father at door; lantern settles on the roof.
language: where is your house, this way, left/right, near/far.

### 2B1 | Ta In and Ta Na share a fish | tier2 | WATERCOLOUR | TRAD
SRC: ตาอินกับตานา (dtaa in gàp dtaa naa); best known from school reader แบบเรียนเร็ว เล่ม 1 by Prince Damrong Rajanubhab, 1889/90, lesson 143: https://www.silpa-mag.com/culture/article_113091 ; textbook excerpts https://www.gotoknow.org/posts/249415 . Parallel (not proven source): Dabbhapuppha Jataka no.400 https://ancient-buddhist-texts.net/English-Texts/Jataka/400.htm
cast: Ta In, Ta Na (old fishermen, friends), Ta Yu (passer-by).
beats: 1 both catch little alone; 2 agree to fish and share; 3 big fish lands; 4 Ta Na wants head, offers tail; 5 quarrel grows; 6 Ta Yu offers to judge if both promise to obey; 7 cuts in three: head to Na, tail to In, keeps middle (belly); 8 walks off whistling; 9 two friends with scraps, regret, maybe laugh and fish again.
note: do not specify fish species.
language: head/tail/middle, mine/yours, give/take.

### 2B2 | Mekhala and Ramasun | tier2 | MURAL | TRAD
SRC: weather myth นางเมขลา / รามสูร (naang mêek-kà-lǎa, raam-má-sǔun); SAC นามานุกรมวรรณคดีไทย https://thailitdir.sac.or.th/character-detail.php?n_id=3419 ; SAC Culturio https://culturio.sac.or.th/content/1838 ; เสฐียรโกเศศ, เมขลา-รามสูร, Fine Arts Dept, B.E.2507 https://digitalcenter.finearts.go.th/ebook/64533b562cc74
beats: 1 rainy season, clouds gather. 2 Mekhala, goddess of the sea, dances holding her crystal jewel. 3 giant Ramasun (with axe) wants it. 4 asks, she refuses. 5 chase across clouds. 6 she flashes jewel = lightning, he is dazzled. 7 throws axe, misses = thunder. 8 rain falls, farmers happy. 9 he fetches axe; next storm they start again. Frame option: child/farmer asking what that noise is.
adaptation: OMIT the literary episode where Ramasun kills Arjuna (พระอรชุน). Keep the chase playful; no romantic pursuit.
language: see/hear, bright/loud, give me/no.

### 2B3 | Toad King brings the rain | tier2 | NATURE | TRAD
SRC: Isan/Lao myth พญาคันคาก (phá-yaa khan-khâak), anonymous, palm-leaf verse, Bodhisatta-birth framing. Summary: Vajirayana Library, วรรณคดีอีสาน เรื่อง พระยาคันคาก เรื่องย่อ (search vajirayana.org); Wajuppa Tossa (trans.), Phya Khankhaak, the Toad King, Bucknell University Press, 1996 https://www1.bucknell.edu/script/upress/book.asp?id=2268 ; SAC https://folktales.sac.or.th/folktale-details.php?id=35/
cast: Toad King; Phaya Thaen (sky god); termites, weevils, scorpions, centipedes, frogs.
beats: 1 toad-skinned prince is wise and loved. 2 sky god jealous, stops rain; land cracks. 3 animals meet. 4 termites build earth road to sky. 5 weevils chew weapon handles. 6 scorpions/centipedes hide and sting. 7 sky god surrenders. 8 deal: people send rockets to ask for rain; frogs croak to say it has arrived; kite bows/whistles say stop for harvest. 9 rain; Bun Bang Fai rocket festival.
adaptation: war-and-rain episode only (full literary version has adult content). Keep battle comic.
visual: colour drains in drought, floods back with rain.

### 2C2 | Wrong bag on the night bus | tier2 | WATERCOLOUR | NEW
cast: traveller (narrator); bag's owner; bus conductor.
setting: overnight bus Chiang Mai > Bangkok, dawn terminus.
beats: 1 sleeps, grabs bag, gets off. 2 opens: not mine. 3-6 clue per scene: one baby shoe / seed packets / photo of a house with a blue gate / lunch box with a note "eat before 8". 7 traveller reads clues, takes motorbike taxi to the market area. 8 finds house. 9 owner is an anxious grandparent with traveller's bag. 10 they swap and share the lunch.
language: whose, mine/yours, clothes/objects, asking directions, times.

### 2C3 | The golden-leaf customer | tier2 | MURAL | NEW
cast: noodle seller (ป้า), quiet elderly customer, seller's nephew.
setting: night noodle stall beside an old, neglected shrine/bodhi tree.
beats: 1 last customer orders same bowl, pays with a gold-coloured leaf. 2-4 repeats nightly; seller keeps leaves in a tin, keeps serving, adds extra meatballs. 5 nephew says stop, no money. 6 seller says a hungry person eats. 7 nephew follows customer to the old tree; he vanishes. 8 morning: they clean and repair the shrine. 9 stall gets long queues; leaves in tin have turned to real gold leaf, which they press on the shrine. 10 last bowl left at the tree.
cautions: gentle spirit, not a named religious figure.
language: ordering food, numbers, money, every day.

### 3A1 | Sudsakorn and the dragon horse | tier3 | MURAL | TRAD
SRC: พระอภัยมณี (phrá à-pai má-nee), verse tale by สุนทรภู่ (Sunthorn Phu, d.1855). Chapter ตอนที่ ๒๔ กำเนิดสุดสาคร: https://vajirayana.org/พระอภัยมณี/ตอนที่-๒๔-กำเนิดสุดสาคร ; https://en.wikipedia.org/wiki/Sudsakorn . Film: Payut Ngaokrachang, สุดสาคร / The Adventure of Sudsakorn, 1979 (do not copy its designs).
canon: Sudsakorn = son of Phra Aphai Mani and a mermaid, raised by a hermit on เกาะแก้วพิสดาร; horse ม้านิลมังกร has dragon head, horse body, naga-like tail, black scales; gets a magic staff; leaves to find father.
MUST_DO: sources conflict on whether he tames the horse or the hermit gives it; capture method NOT verified. Read ch.24 before writing.
beats: 1 boy on the island with hermit and mermaid mother. 2 sees strange beast by shore. 3 first try fails. 4 hermit's advice/gift. 5 catches and calms it (per ch.24). 6 first ride over waves. 7 asks about his father. 8 farewell, sets out.
adaptation: stop before the naked ascetic (ชีเปลือย) who pushes him off a cliff (ch.24 later part) unless a cliffhanger is wanted.

### 3A3 | Where the colours go at night | tier3 | NATURE | NEW
cast: child; grandparent; fireflies; night animals.
setting: upcountry house by rice fields and stream, dusk to dawn.
beats: 1 child asks where colour goes when dark. 2 grandparent: let's look. 3 follow fireflies. 4-7 colours found resting one per stop: green asleep in banana leaves, red in a shuttered flower, blue at the bottom of a water jar, gold around a temple roof. 8 child wants to keep one in a jar; grandparent says morning needs it; child lets go. 9 sunrise, colours return.
language: colours, where/at, because, asleep/awake.

### 3B2 | Kraithong and Chalawan | tier3 | NATURE | TRAD
SRC: Phichit folktale ไกรทอง (krai-tohng) / ชาละวัน; lakhon nok บทละครนอก credited to King Rama II; SAC นามานุกรมวรรณคดีไทย https://thailitdir.sac.or.th/literature-detail.php?meta_id=27 (cites กรมศิลปากร, บทละครนอกรวม 6 เรื่อง, 2513); https://en.wikipedia.org/wiki/Krai_Thong . Use the folktale outline; the royal play may mainly cover the later jealousy episode (Wimala).
cast: Chalawan (crocodile lord; human in his underwater golden cave); Taphao Thong ตะเภาทอง; sister Taphao Kaeo ตะเภาแก้ว; their rich father; Krai Thong (crocodile hunter from Nonthaburi) and his teacher.
beats: 1 sisters bathe; Chalawan takes Taphao Thong. 2 father offers reward. 3 Krai Thong accepts, gets magic spear. 4 Chalawan dreams of death, warned to stay in cave 7 days. 5 Krai Thong's spell draws him out; fight on the river. 6 wounded, retreats. 7 Krai Thong dives into golden cave. 8 kills Chalawan. 9 brings Taphao Thong home.
adaptation: OMIT seduction of Wimala and marriage to both sisters.

### 3C1 | One stall, two mango sellers | tier3 | WATERCOLOUR | NEW
cast: two rival mango sticky rice sellers (one sweet-talker, one perfectionist), customers, festival organiser.
setting: temple fair / Songkran street market.
beats: 1 rivalry established. 2 double-booked: one stall. 3 line drawn down middle. 4 one has great rice, bad mangoes today; other reverse. 5 both sell nothing. 6 storm knocks awning; they save each other's goods. 7 combine rice+mango. 8 huge queue. 9 argue about whose name goes first on the sign; sign keeps changing. 
language: comparisons (sweeter, better), prices, because/but.

### 3C3 | Back for the rice harvest | tier3 | WATERCOLOUR | NEW
cast: narrator (office worker, Bangkok), mother, uncle, childhood friend, grandmother with fading memory.
setting: upcountry village, harvest week.
beats: 1 arrives in city shoes. 2 mother remembers them as picky child. 3 uncle: as the one who was scared of buffalo. 4 friend: as the one who stole his bicycle. 5 narrator tries to prove they've changed; fails in the field (blisters). 6 learns to tie a sheaf. 7 grandmother mistakes them for grandfather/another relative; talks of the past. 8 harvest meal; everyone's versions told at once. 9 narrator adds their own memory; decides to return next year.
language: used to / now, past time words, family terms, feelings. No alcohol at the meal.

### 4A1 | Escape from the sea ogress | tier4 | MURAL | TRAD
SRC: พระอภัยมณี, สุนทรภู่. ตอนที่ ๙ พระอภัยมณีหนีนางผีเสื้อ: https://vajirayana.org/v2/books/พระอภัยมณี/ตอนที่-๙ ; context ตอนที่ ๒ นางผีเสื้อลักพระอภัยมณี; https://en.wikipedia.org/wiki/Phra_Aphai_Mani
CORRECTION: approved synopsis said the flute helps him escape. Summaries of the original say: the flute (ปี่) draws the ogress, who abducts him; escape is engineered with his son by her, สินสมุทร (Sin Samut), and an old merman/mermaid couple; the flute kills her LATER (she turns to stone). Use the canonical sequence; flute bookends the story. Owner informed in chat.
cast: Phra Aphai Mani (prince, flute player); นางผีเสื้อสมุทร; Sin Samut; merman family; hermit.
beats: 1 prince plays flute by sea. 2 ogress hears, carries him to cave (she appears as a beautiful woman). 3 years pass; son Sin Samut. 4 Sin Samut slips out, catches merfolk, who offer help. 5 prince sends ogress away to fast three days. 6 flight across sea on merfolk's backs. 7 she returns, rages, chases. 8 they reach the hermit's island, which she cannot attack. 9 she weeps at the shore (sympathetic: she loses husband and son). 
ending: stop at 9 for children; do not show her death. Verify ch.9 before writing.

### 4A3 | The young naga goes to town | tier4 | NATURE | NEW (naga motif only)
cast: young river naga; its grandmother naga; a child on a shophouse balcony; town cats; street vendors.
setting: rainy-season flood in a riverside town.
beats: 1 naga hears city noises; grandmother forbids. 2 flood rises; naga swims up the streets. 3-5 mistakes: thinks traffic light is a jewel, tuk-tuk a beetle, drainpipe a cousin. 6 its tail causes trouble (more water). 7 child sees it, explains people's houses are flooding. 8 naga drinks up/leads the water back. 9 water falling, must leave before stranded; child helps. 10 boat-race season: child sees a long wave beside the boats.
language: if/when, should, directions, describing things.
caution: playful, respectful; naga is sacred to many.

### 4B1 | Mae Nak Phra Khanong | tier4 | PUPPET | TRAD
SRC: แม่นาคพระโขนง. Earliest written: ก.ศ.ร. กุหลาบ, สยามประเภท, 10 Mar ร.ศ.118 (1899), a non-supernatural account (husband ชุ่ม) https://www.silpa-mag.com/history/article_22373 ; stage play อีนากพระโขนง by หมากพญา, Pridalai theatre, c.1912; standard plot https://en.wikipedia.org/wiki/Mae_Nak_Phra_Khanong ; book: เอนก นาวิกมูล, เปิดตำนานแม่นากพระโขนง (publisher/year unverified).
cast: Nak; husband Mak; baby; neighbours; monk.
beats: 1 couple by Phra Khanong canal; she is pregnant. 2 Mak conscripted. 3 she and baby die in childbirth. 4 Mak returns wounded; finds them waiting, joyful. 5 neighbour warns; he disbelieves. 6 odd signs. 7 she stretches her arm far to pick up a dropped lime. 8 he flees to Wat Mahabut. 9 village terrorised. 10 monk calms her; farewell.
adaptation: use the gentle ending (persuaded to pass on) rather than jar/imprisonment; keep it tender; horror restrained. Tell from the neighbour or Mak.

### 4B3 | Sri Thanonchai takes you at your word | tier4 | MURAL | TRAD (+NEW episodes)
SRC: oral trickster cycle ศรีธนญชัย (sǐi tá-non-chai), Isan/Lao เซียงเมี่ยง; many versions, no verified standard edition. https://en.wikipedia.org/wiki/Sri_Thanonchai ; SAC https://folktales.sac.or.th/folktale-details.php?id=16 ; article https://so04.tci-thaijo.org/index.php/jasu/article/view/250403
attested episodes: (a) told by master to pick up whatever falls while carrying the betel box, collects stones and dung [WEAK SRC, Xieng Mieng version: http://dhammajak.net/forums/viewtopic.php?f=5&t=27586]; (b) told to tie up the cattle, hangs them in a tree.
cast: Sri Thanonchai; a greedy nobleman (keep him a nobleman, NOT the king).
beats: 1 nobleman hires him cheaply, orders must be obeyed exactly. 2 episode (a). 3 episode (b). 4 one NEW episode about wages/food worded greedily by the nobleman and turned against him. 5 nobleman pays in full to be rid of him.
adaptation: avoid the baby-washing episode (child death).
language: exact wording, everything/only, orders and conditions.

### 4C1 | Love letters on the ferry | tier4 | WATERCOLOUR | NEW
cast: commuter (narrator); ferry ticket collector; an elderly letter writer; the elderly intended recipient.
setting: Chao Phraya cross-river/express boat and old riverside lanes; present day.
beats: 1 finds tin under a loose seat. 2 unsigned letters, decades old: arranging to meet at a pier. 3-5 clues: a pier since closed, a sweet shop, a nickname. 6 finds the writer's sweet shop run by a grandchild. 7 writer believes recipient rejected them; recipient believes writer never wrote. 8 narrator delivers. 9 two old people meet on the ferry; not a romance restored necessarily, but an answer.
language: past narrative, reported speech, polite registers with elders.

### 4C3 | Meeting the parents | tier4 | WATERCOLOUR | NEW
cast: narrator; partner; partner's mother and father. No gender fixed for narrator or partner.
setting: family home upcountry, one lunch and afternoon.
beats: 1 narrator rehearses polite fibs. 2 "I love very spicy food" > mother produces fiery dishes. 3 "I can fix anything" > handed broken pump. 4 "I adore dogs" > three huge ones. 5 "I sing a little" > neighbours invited. 6 escalation, partner amused. 7 narrator confesses everything. 8 father confesses his own long-running fib (he also hates the dish mother cooks). 9 mother knew all along. 10 honest second helping.
language: a bit / very, can / can't, polite particles, softening refusals.
note: magical element = each fib coming true next moment; may be played as coincidence.

### 5A1 | The story that would not stay still | tier5 | PUPPET | NEW
cast: grandmother; grandchild; story characters (a princess, a tiger, a boatman) as puppets.
setting: bedroom under mosquito net; inner story on a lit screen.
beats: 1 grandmother starts a traditional-style tale. 2 child objects: tiger shouldn't be bad. 3 puppets rearrange. 4 child adds a motorbike. 5 grandmother resists, negotiates. 6 inner story tangles. 7 child falls quiet; grandmother asks what happens next. 8 child tells the ending; grandmother learns it was her own mother's ending, or a new one. 9 both asleep; puppets take a bow.
language: two registers (storytelling vs chatter), suppose/instead/but then, negotiation.

### 5A3 | The strangest animal in Himmaphan | tier5 | MURAL | NEW (setting TRAD)
SRC setting: ป่าหิมพานต์ (bpàa hǐm-má-paan), mythical forest of Buddhist cosmology; ส. พลายน้อย, สัตว์หิมพานต์, พิมพ์คำ 4th ed. 2552, ISBN 9789745767317 https://library.tcdc.or.th/record/view/b00039794 (contents not inspected); https://en.wikipedia.org/wiki/Himavanta (weakly sourced).
cast: กินนร/กินรี (human above, bird below); คชสีห์ (lion body, elephant head); กบิลปักษา (monkey-bird); มัจฉามังกร (dragon-fish); an ordinary cat who wandered in (judge or contestant).
beats: 1 contest announced. 2-5 each boasts of its parts and shows a talent that half fails. 6 arguments about which part counts. 7 judge notices the cat. 8 cat, only a cat, is voted strangest. 9 everyone tries to be a plain cat.
caution: check each creature's form in the book before illustrating.
language: description, comparison, superlatives, humour.

### 5B1 | Khun Chang, Khun Phaen and Wanthong | tier5 | MURAL | TRAD
SRC: เสภาขุนช้างขุนแผน (kǔn cháang kǔn pɛ̌ɛn), older oral sepha, multiple authors; Wachirayan Library edition ed. Prince Damrong, 1917-18, 3 vols, 43 chapters; https://vajirayana.org/ขุนช้างขุนแผน-ฉบับหอพระสมุดวชิรญาณ ; ch.35 ขุนช้างถวายฎีกา, ch.36 ฆ่านางวันทอง. English: Chris Baker & Pasuk Phongpaichit, The Tale of Khun Chang Khun Phaen, Silkworm Books, 2010. https://en.wikipedia.org/wiki/Khun_Chang_Khun_Phaen
cast: พลายแก้ว later Khun Phaen; Khun Chang; นางพิมพิลาไลย later Wanthong; son พระไวย; the king (phra phan wasa).
beats: 1 three childhood friends in Suphanburi. 2 Phaen and Phim love. 3 they marry; Phaen sent to war. 4 false news of his death; Chang presses; her name now Wanthong. 5 she is married to Chang. 6 Phaen returns, rivalry, he takes her away. 7 years pass; son grows up and brings her back. 8 Chang petitions the king. 9 asked to choose, she cannot. 10 sentence and execution; son's reprieve arrives too late.
adaptation: restrained; no sexual content; no violence shown. Narrate from outside; 5B2 covers her view, so avoid duplicate scenes where possible. Verify plot of early beats against the text (only ch.35-36 outline was checked).
caution: a literary king condemns her; owner to confirm acceptable given the project's avoid-monarchy rule.

### 5B2 | Wanthong's side | tier5 | PUPPET | TRAD retold (new point of view)
SRC: as 5B1, especially ch.35-36.
frame: the night/moment she is asked to choose. First person.
beats: 1 "they call me two-hearted". 2 childhood. 3 the man she chose, and his absences. 4 the report of his death, family pressure. 5 the man who stayed. 6 being carried off and brought back; never asked. 7 her son. 8 the question. 9 her honest answer: she cannot divide gratitude from love. 10 end before execution; silhouette leaves the screen.
language: feelings, conditionals, rhetorical questions; some literary words glossed.
invention_limit: inner thoughts invented; events must match canon.

### 5C1 | The poet's last notebook | tier5 | WATERCOLOUR | NEW
cast: translator (narrator); librarian; the dead poet (FICTIONAL, never a real person).
setting: Bangkok, old wooden library/shophouse, one week of rain.
beats: 1 commission to translate. 2 poem mentions a spilt coffee, that morning. 3-5 more matches: a broken sandal, a stranger's umbrella, a phone call from a sibling. 6 translator skips ahead: last poem unfinished. 7 tries to disobey the poems. 8 finds the poet wrote of "whoever reads this in my language's second home". 9 translator writes the final lines themself.
language: nuance, imagery, might have/should have. Short poems embedded must be newly written.

### 5C2 | Last fare of the night | tier5 | PUPPET | NEW
cast: night taxi driver; quiet passenger; a street vendor who remembers old Bangkok.
setting: Bangkok 2-4 a.m.; canals filled in to make roads.
beats: 1 passenger gives an address no map knows. 2 gets out at a mall, vanishes; fare left in old coins. 3 repeats nightly. 4 driver starts asking about the past. 5 vendor: that lane was a canal. 6 driver finds old map. 7 takes passenger along the buried canal's line, narrating what used to be there as passenger corrects. 8 at the spot, sound of water; passenger gets out home. 9 next night the back seat is empty, a lotus or wet footprint left.
language: directions, used to be, taxi talk, idiom.

NOTE: 5C3 (tree and new road) was NOT selected.

## OPEN_ITEMS
- verify all SRC pages (network allowlist blocked opening most Thai sites; only en.wikipedia pages opened, batch: 3A1,3B2,4A1,4B1,4B3,5B1; tier1-2 sources seen in search results only).
- 3A1: read ch.24 for how the horse is obtained.
- 4A1: read ch.9; synopsis correction noted.
- 4B3: find a stronger source for betel-box episode.
- 5B1: owner to confirm king/execution content.
- native speaker to check all eventual Thai.
