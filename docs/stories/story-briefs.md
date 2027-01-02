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
  PAPER THEATRE: pinned card puppets on a shallow stage, aged earth colours (approved style T; no story uses it yet).
writing_rules: everyday spoken Thai; short lines; one speaker per line, and record who says it (docs/stories/storybook-in-the-app.md); every line must be speakable aloud; new Thai needs native-speaker check. Dialogue and narration are written to the story's tier from the first draft: everyday words, plus 5 to 10 new words taught in a warm-up before the story, with line length, sentence types and grammar fit for that tier (.claude/skills/new-storybook/SKILL.md, "Language for the level"). A brief's plot does not justify extra rare words. Romanisation must follow SPELLING in game/words.js. See CONTRIBUTING.md (avoid alcohol, politics, real monarchy, sexual content).
citation_status: entries marked (read) were opened and read; see OPEN_ITEMS for the rest.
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
SRC: saying กบในกะลา / กบในกะลาครอบ (kòp nai kà-laa [khrôp]); Wiktionary definition: "ผู้มีความรู้และประสบการณ์น้อยแต่สำคัญตนว่ามีความรู้มาก"; https://th.wiktionary.org/wiki/%E0%B8%81%E0%B8%9A%E0%B9%83%E0%B8%99%E0%B8%81%E0%B8%B0%E0%B8%A5%E0%B8%B2%E0%B8%84%E0%B8%A3%E0%B8%AD%E0%B8%9A . No traditional narrative was found; present as a new story built on the proverb, not as a folk tale.
cast: frog; a child or a crab who lifts the shell.
beats: 1-3 frog proudly inventories his world (my floor, my sky, my one ant), declares it the biggest. 4 knocking outside; frog denies there is an outside. 5 shell lifted: huge sky, paddy, palms, mountains. 6 frog scared, ducks back. 7 peeks again. 8 meets another frog; asks what is beyond the mountain. 9 hops off; shell left as a hat/bowl.
visual: scenes 1-4 small circular dim frame; scene 5 full bleed colour.
language: big/small, have/not have, I see.

### 1B3 | Grandma's beans (Yai ka Ta) | tier1 | WATERCOLOUR | TRAD
SRC: oral cumulative tale ยายกะตา (yaai gà dtaa), anonymous. Full chain (read): https://www.saranukromthai.or.th/oldchild/3159 ; title+opening line: https://www.thaipbs.or.th/program/bedtimestory/episodes/91034 . Unverified: painted at Wat Pho.
canonical_chain (read): 'ยายกะตาปลูกถั่วปลูกงาให้หลานเฝ้า หลานไม่เฝ้า' (grandchild told to guard, does NOT); crow eats 7 seeds 7 ทะนาน; grandma scolds, grandpa beats; child asks hunter > mouse > cat > dog > stick (ไม้ค้อน) > fire > water > riverbank > elephant > gnat (แมลงหวี่). Every refusal: 'ไม่ใช่ธุระอะไรของข้า'. Gnat agrees, threatens to swarm elephant's eyes until they rot (soften); chain reverses; seeds returned; child no longer punished.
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
SRC: ตาอินกับตานา / ตานากับตาอิน (read, as PDFs supplied by owner): school reader แบบเรียนเร็ว สำหรับเรียนหนังสือไทย เล่ม 1, Prince Damrong Rajanubhab, first printed ร.ศ.108 (1889/90), สอนอ่านบทที่ 143. Full text quoted in วิภา จิรภาไพศาล, ศิลปวัฒนธรรม https://www.silpa-mag.com/culture/article_113091 (quotes 9th printing, ร.ศ.118, บำรุงนุกูลกิจ) and https://www.gotoknow.org/posts/249415 . Later Suntaraporn song of the same name (do not reuse lyrics). Parallel, not proven source: Dabbhapuppha Jataka no.400 https://ancient-buddhist-texts.net/English-Texts/Jataka/400.htm
cast: ตานา, ตาอิน (friends living by the sea), ตาอยู่ (passer-by, on his way back from buying paper to make kites to sell).
beats: 1 they always fish together along the shore, catch too little. 2 Ta Na proposes going separate ways and sharing the catch; Ta In agrees. 3 Ta In tries shallows, beach, canal; Ta Na goes to deep water, scoops up a big shark (ฉลาม). 4 Ta In comes home empty-handed; Ta Na teases him. 5 Ta Na offers half: head end for himself as catcher, tail for Ta In. 6 Ta In objects: that was not the deal. 7 Ta Yu walks by carrying paper; they take him for a judge and invite him up. 8 he pretends to be weary from court work and reluctant; agrees only if they obey everything. 9 cuts fish in three: head to Na, tail to In, middle (with the fatty belly) to himself. 10 they regret calling an outsider; from then on they share without quarrelling.
adaptation: original calls Ta Yu แขนคอก (crooked arm); omit.
language: head/tail/middle, mine/yours, give/take, promise.

### 2B2 | Mekhala and Ramasun | tier2 | MURAL | TRAD
BUILT: as PAPER THEATRE (owner's choice), 1 January 2027. The approved lines are in trials/storybook/2B2/book.js. See paper-theatre-guide.md.
SRC: weather myth นางเมขลา / รามสูร (naang mêek-kà-lǎa, raam-má-sǔun). Beats (read): https://www.finearts.go.th/museumstorage/view/42638-นางเมขลาล่อแก้ว ; https://culturio.sac.or.th/content/1838 ; Rama I Ramakien, สมุดไทยเล่มที่ ๕, on vajirayana.org (บทละครเรื่องรามเกียรติ์; includes Arjuna episode). Book (catalogue only): เสฐียรโกเศศ และ นาคะประทีป, เมขลา-รามสูร, การพิมพ์พาณิชย์, 2507 https://www.finearts.go.th/chiangmailibrary/view/18064-เมขลา---รามสูร
beats: 1 rainy season, clouds gather. 2 Mekhala, goddess of the sea, dances holding her crystal jewel. 3 giant Ramasun (with axe) wants it. 4 asks, she refuses. 5 chase across clouds. 6 she flashes jewel = lightning, he is dazzled. 7 throws axe, misses = thunder. 8 rain falls, farmers happy. 9 he fetches axe; next storm they start again. Frame option: child/farmer asking what that noise is.
adaptation: OMIT the literary episode where Ramasun kills Arjuna (พระอรชุน). Keep the chase playful; no romantic pursuit.
language: see/hear, bright/loud, give me/no.

### 2B3 | Toad King brings the rain | tier2 | NATURE | TRAD
SRC: Isan/Lao myth พญาคันคาก (phá-yaa khan-khâak), anonymous, palm-leaf verse. Summary: Vajirayana Library, วรรณคดีอีสาน เรื่อง พระยาคันคาก เรื่องย่อ https://vajirayana.org/วรรณคดีอีสาน-เรื่อง-พระยาคันคาก/เรื่องย่อ ; beats: https://th.wikipedia.org/wiki/พญาคันคาก; Wajuppa Tossa (trans.), Phya Khankhaak, the Toad King, Bucknell University Press, 1996 https://www1.bucknell.edu/script/upress/book.asp?id=2268 ; SAC https://folktales.sac.or.th/folktale-details.php?id=35/
cast: Toad King; Phaya Thaen (sky god); termites, weevils, scorpions, centipedes, frogs.
beats: 1 toad-skinned prince is wise and loved. 2 sky god jealous, stops rain; land cracks. 3 animals meet. 4 termites build earth road to sky. 5 weevils chew weapon handles. 6 scorpions/centipedes hide and sting. 7 sky god surrenders. 8 deal: people send rockets to ask for rain; frogs croak to say it has arrived; kite bows/whistles say stop for harvest. 9 rain; Bun Bang Fai rocket festival.
adaptation: war-and-rain episode only (full literary version has adult content). Keep battle comic.
versions: beats 5,6,8 follow 'สำนวนที่ 1' on th.wikipedia only. SAC: ants/termites eat weapons, frogs/crows/chickens drown out spells, vultures eat snakes, only deal is rockets. Vajirayana: elephant duel, naga ties up sky god, no insects/rockets. Vajirayana+SAC: prince sheds toad form and becomes handsome BEFORE reigning and war; keeping toad skin is a deliberate adaptation.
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
SRC: พระอภัยมณี (phrá à-pai má-nee), verse tale by สุนทรภู่ (Sunthorn Phu, d.1855). ตอนที่ ๒๔ กำเนิดสุดสาคร (read): https://vajirayana.org/พระอภัยมณี/ตอนที่-๒๔-กำเนิดสุดสาคร . 1979 cartoon film สุดสาคร exists (th.wikipedia); attribution to Payut Ngaokrachang comes from the art artifact/M+ and was not re-checked (do not copy its designs).
canon (read in ch.24): Sudsakorn = son of Phra Aphai Mani and a mermaid, raised by a hermit on เกาะแก้วพิสดาร. At age 3 slips away while hermit meditates, meets the beast, fights it till dusk, flees (its bites cannot pierce him). Hermit gives a mantra and a consecrated rattan loop with sacred thread. Next dawn: grabs whiskers, loops head, recites spell 7 times; beast goes limp then devoted; he rides it home; hermit names it ม้านิลมังกร. Form: dragon face, horse body+hooves, naga tail, black, diamond fangs, black-gem scales. Hermit then gives magic staff ไม้เท้าทิพย์, Phra Aphai's gold hairpin, tiger-skin hermit outfit; boy says goodbye to mother and leaves as a little hermit.
note: en.wikipedia 'Sudsakorn' says the hermit GIVES the horse; the verse contradicts it, follow the verse. Omit from retelling: horse eats people / is called กะเทย.
beats: 1 boy on the island with hermit and mermaid mother. 2 meets strange beast. 3 fights all day, has to flee. 4 hermit gives mantra and rattan loop. 5 loops and calms it. 6 first ride. 7 hermit names horse, tells him about his father. 8 gifts, farewell to mother, sets out.
adaptation: stop before the naked ascetic (ชีเปลือย) who pushes him off a cliff (ch.24 later part) unless a cliffhanger is wanted.

### 3A3 | Where the colours go at night | tier3 | NATURE | NEW
cast: child; grandparent; fireflies; night animals.
setting: upcountry house by rice fields and stream, dusk to dawn.
beats: 1 child asks where colour goes when dark. 2 grandparent: let's look. 3 follow fireflies. 4-7 colours found resting one per stop: green asleep in banana leaves, red in a shuttered flower, blue at the bottom of a water jar, gold around a temple roof. 8 child wants to keep one in a jar; grandparent says morning needs it; child lets go. 9 sunrise, colours return.
language: colours, where/at, because, asleep/awake.

### 3B2 | Kraithong and Chalawan | tier3 | NATURE | TRAD
SRC: Phichit folktale ไกรทอง (krai-tohng) / ชาละวัน. Library prose summary of the pre-play story (read): https://vajirayana.org/บทลครนอก-พระราชนิพนธ์รัชกาลที่-๒-รวม-๖-เรื่อง-ฉบับหอพระสมุดวชิรญาณ/นิทานเรื่องไกรทอง-เรื่องตอนต้น-ก่อนตอนที่ทรงพระราชนิพนธ์เปนบทลคร ; https://en.wikipedia.org/wiki/Krai_Thong . Rama II's lakhon nok covers ONLY the later Wimala episodes, not this plot.
variants: vajirayana summary: no 7-day warning (Chalawan blocks cave with rocks); Krai Thong captures him, townsfolk kill him on land with the special spear; Taphao Thong mute until he dies. en.wikipedia: 7-day warning, dies in cave. Beats below follow en.wikipedia.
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
SRC: พระอภัยมณี, สุนทรภู่. ตอนที่ ๙ พระอภัยมณีหนีนางผีเสื้อ (read): https://vajirayana.org/v2/books/พระอภัยมณี/ตอนที่-๙ ; also ch.2, ch.14; https://en.wikipedia.org/wiki/Phra_Aphai_Mani
CORRECTION: approved synopsis said the flute helps him escape; wrong. Flute draws the ogress (ch.2); escape is by Sin Samut and a merman family (ch.9); flute kills her in ch.14 after a later shipwreck, on another shore (turns to stone). Owner informed.
cast: Phra Aphai Mani (prince, flute player); นางผีเสื้อสมุทร; Sin Samut (aged 8 at escape); old merman, mermaid wife, their daughter (later mother of Sudsakorn, see 3A1); hermit.
beats (canon order): 1 prince plays flute by sea. 2 ogress hears, carries him off, takes a woman's form; son born. 3 Sin Samut pushes open the stone door, plays outside, catches old merman, drags him in. 4 father tells boy his mother is an ogress; merman offers to carry them to hermit's island; boy puts him out, recloses cave. 5 ogress dreams of attack; prince falsely interprets: fast alone at a mountain 3 days and nights. 6 he takes flute, boy opens door; merman carries prince, wife carries boy, daughter follows. 7 ogress finds them gone, chases; Sin Samut decoys her riding a fish. 8 [canon: she kills and eats both old merfolk] daughter carries prince to เกาะแก้วพิสดาร. 9 demons die on touching island sand; she pleads and wails at shore, then insults hermit and mermaid; hermit throws consecrated sand, she flees.
adaptation: for child listener, merfolk elders escape or are left behind unharmed (departs from canon); end on her weeping at the shore (departs from canon); never show her death.

### 4A3 | The young naga goes to town | tier4 | NATURE | NEW (naga motif only)
cast: young river naga; its grandmother naga; a child on a shophouse balcony; town cats; street vendors.
setting: rainy-season flood in a riverside town.
beats: 1 naga hears city noises; grandmother forbids. 2 flood rises; naga swims up the streets. 3-5 mistakes: thinks traffic light is a jewel, tuk-tuk a beetle, drainpipe a cousin. 6 its tail causes trouble (more water). 7 child sees it, explains people's houses are flooding. 8 naga drinks up/leads the water back. 9 water falling, must leave before stranded; child helps. 10 boat-race season: child sees a long wave beside the boats.
language: if/when, should, directions, describing things.
caution: playful, respectful; naga is sacred to many.

### 4B1 | Mae Nak Phra Khanong | tier4 | PUPPET | TRAD
SRC: แม่นาคพระโขนง. Earliest written: ก.ศ.ร. กุหลาบ, สยามประเภท, Saturday 10 March ร.ศ.118 (= March 1900 modern reckoning), non-supernatural account, husband ชุ่ม: https://www.silpa-mag.com/culture/article_34905 ; https://www.silpa-mag.com/history/article_2166 ; https://th.wikipedia.org/wiki/แม่นากพระโขนง . Stage play อีนากพระโขนง by หมากพญา (pen name of กรมพระนราธิปประพันธ์พงศ์), Pridalai theatre, c.1912. Plot: https://en.wikipedia.org/wiki/Mae_Nak_Phra_Khanong . Book: เอนก นาวิกมูล, เปิดตำนานแม่นากพระโขนง, 3rd printing, มติชน, 2549.
cast: Nak; husband Mak; baby; neighbours; monk.
beats: 1 couple by Phra Khanong canal; she is pregnant. 2 Mak conscripted. 3 she and baby die in childbirth. 4 Mak returns wounded; finds them waiting, joyful. 5 neighbour warns; he disbelieves. 6 odd signs. 7 she stretches her arm far to pick up a dropped lime. 8 he flees to Wat Mahabut. 9 village terrorised. 10 monk calms her; farewell.
adaptation: use the gentle ending (persuaded to pass on) rather than jar/imprisonment; keep it tender; horror restrained. Tell from the neighbour or Mak.

### 4B3 | Sri Thanonchai takes you at your word | tier4 | MURAL | TRAD (+NEW episodes)
SRC: ศรีทะนนไชย สำนวนกาพย์, Fine Arts Dept edition, preface 2501 (1958) (read): https://vajirayana.org/ศรีทะนนไชย-สำนวนกาพย์/ศรีทะนนไชย . Oral cycle; Isan/Lao เซียงเมี่ยง; many versions. https://en.wikipedia.org/wiki/Sri_Thanonchai
attested episodes (in that text): (a) master is a court official หลวงนาย; betel goes missing from box, he says it fell out; order 'สิ่งไรตกบ่า เก็บกวาดเอามา ใส่ไว้ให้ดี'; next morning spills box and fills it with horse/elephant dung and dust; other officials mock master. (b) masters are a farming couple; told 'เอางัวผูกไว้ข้างบน', hoists two oxen up a sugar palm, they die (change so oxen survive). (c) told to call master to eat, shouts it across the officials.
cast: Sri Thanonchai; หลวงนาย (official, made greedy for this retelling; NOT the king); farming couple if using (b).
beats: 1 nobleman hires him cheaply, orders must be obeyed exactly. 2 episode (a). 3 episode (b). 4 one NEW episode about wages/food worded greedily by the nobleman and turned against him. 5 nobleman pays in full to be rid of him.
adaptation: avoid the baby-washing episode (child death).
language: exact wording, everything/only, orders and conditions.

### 4C1 | Love letters on the ferry | tier4 | WATERCOLOUR | NEW
BUILT as a trial, 18 pages, 2 January 2027: `trials/storybook/4C1/`.
cast: commuter (narrator); ferry ticket collector; an elderly sweet maker (the letter writer); a tall elderly man, nicknamed Yohng; the writer's grandchild.
setting: Chao Phraya cross-river ferry and old riverside lanes; present day, with memories of the 1970s drawn in ink.
beats: 1-2 finds a tin under a loose seat. 3-5 letters; the reader learns on 5 that both are men. 6 one letter still sealed: "the old pier, the last boat, please come". 7 the pier, closed. 8 the collector found the tin years ago and put it back. 9-10 a sweet wrapper leads to a shop and the writer's grandchild. 11-13 the writer waited, was not met, married, and wants it left alone. 14-16 the other man, who stayed away fearing they had been found out, is on the early boat; she gives him the sealed letter privately. 17 she tells each only that the other is alive; the writer refuses, then wraps one red sweet. 18 the two old men on the ferry; the families are never told.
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
SRC setting: ป่าหิมพานต์ (bpàa hǐm-má-paan), mythical forest of Buddhist cosmology; ส. พลายน้อย, สัตว์หิมพานต์, พิมพ์คำ, 2552, ISBN 9789745767317 https://library.tcdc.or.th/record/view/b00039794 (contents not inspected); creature forms match https://en.wikipedia.org/wiki/Himavanta
cast: กินนร/กินรี (human above, bird below); คชสีห์ (lion body, elephant head); กบิลปักษา (monkey-bird); มัจฉามังกร (dragon-fish); an ordinary cat who wandered in (judge or contestant).
beats: 1 contest announced. 2-5 each boasts of its parts and shows a talent that half fails. 6 arguments about which part counts. 7 judge notices the cat. 8 cat, only a cat, is voted strangest. 9 everyone tries to be a plain cat.
caution: check each creature's form in the book before illustrating.
language: description, comparison, superlatives, humour.

### 5B1 | Khun Chang, Khun Phaen and Wanthong | tier5 | MURAL | TRAD
SRC: เสภาขุนช้างขุนแผน (kǔn cháang kǔn pɛ̌ɛn), older oral sepha, multiple authors; Wachirayan Library edition ed. Prince Damrong, 1917-18, 43 chapters. Read: ch.1, 11-13, 18, 35, 36 at https://vajirayana.org/ขุนช้างขุนแผน-ฉบับหอสมุดแห่งชาติ (e.g. /ตอนที่-๓๕ ). English: Chris Baker & Pasuk Phongpaichit, The Tale of Khun Chang Khun Phaen, Silkworm Books, 2010. https://en.wikipedia.org/wiki/Khun_Chang_Khun_Phaen
cast: พลายแก้ว later Khun Phaen; Khun Chang; นางพิมพิลาไลย later Wanthong; son พระไวย; the king (phra phan wasa).
beats: 1 three childhood friends in Suphanburi. 2 Phaen and Phim love. 3 they marry; Phaen sent to war. 4 she falls ill; on a monk's advice renamed Wanthong (ch.11); then Chang brings a pot of bones, claims Phaen dead. 5 her mother beats her into Chang's bridal house (ch.12). 6 Phaen returns with second wife Laothong; quarrel; Wanthong tries to hang herself; mother beats her; Chang forces himself on her (ch.13). 7 much later Phaen takes her away; she first refuses (ch.18). 8 grown son fetches her by night; Chang petitions king (ch.35). 9 asked to choose. 10 executed; son's pardon arrives too late (ch.36).
adaptation: restrained; no sexual content, no on-page violence, no drinking; convey coercion (beats 5-6) as being forced against her will, without depicting it and without presenting it as romance. 5B2 covers her view, avoid duplicate scenes.
owner_decision: approved (retelling of an existing classic, so the literary king is acceptable); applies to 5B1 and 5B2.

### 5B2 | Wanthong's side | tier5 | PUPPET | TRAD retold (new point of view)
SRC: as 5B1, especially ch.35-36 (read).
canon_answer (ch.35): silent at first while Chang and son signal to her; privately she does NOT love Chang at all, loves her son, fears answering wrongly, decides to answer neutrally so the king will separate them. Aloud: loves Khun Phaen very much, having shared hardship; Khun Chang never said a harsh word, gave her money and servants; loves her son as much as a husband. King takes this as loving both, insults her, orders death.
frame: the night/moment she is asked to choose. First person.
beats: 1 'they call me two-hearted'. 2 childhood. 3 the man she loves, his absences, his second wife. 4 report of his death, mother's force. 5 life with Chang: material kindness, no love. 6 carried off and brought back; never asked. 7 her son. 8 the question; silence. 9 her careful neutral answer and what she hoped it would do. 10 end before execution; silhouette leaves screen.
language: feelings, conditionals, rhetorical questions; some literary words glossed.
invention_limit: inner thoughts invented but must not give her love for Chang; events and spoken answer must match canon.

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
- 1B3: Wat Pho painting claim unverified (removed).
- 3B2: thailitdir meta_id=27 could not be opened (removed from SRC). 
- 3A1: film director attribution not re-checked.
- 5A3: book contents not inspected.
- 5B1/5B2: king/execution content approved by owner as part of an existing classic.
- native speaker to check all eventual Thai.
