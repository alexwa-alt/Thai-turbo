# How common the words are

Which Thai words are most used, to decide what to teach first and what must keep coming back. Looked up on 1 January 2027.

## Sources

| List | What it counts | Good for | Weak at | Licence |
|---|---|---|---|---|
| [FrequencyWords, Thai](https://github.com/hermitdave/FrequencyWords/tree/master/content/2018/th) (`th_50k.txt`) | Film and TV subtitles (OpenSubtitles 2018) | Speech: greetings, questions, replies | Film drama words, translated dialogue, some broken characters and English | CC BY-SA 4.0 |
| [Thai National Corpus frequencies](https://github.com/PyThaiNLP/pythainlp/blob/dev/pythainlp/corpus/tnc_freq.txt), as shipped with PyThaiNLP | A large collection of mostly written Thai | Nouns and verbs of daily life | Formal words rank higher than in speech | CC0 |

Both are Thai lists, so no English stand-in was needed.

## How to use them

- A word’s **rank** is its place in a list: 1 is the most common. Entries with no Thai letters, and two broken ones, are skipped.
- Take the **better of the two ranks**.
- **Everyday:** better rank of 3,000 or less, plus a few compounds added by hand (listed in [word-plan.md](word-plan.md)). By rank alone that is 287 of the 512 words the conversations teach.
- A missing rank doesn’t mean a rare word. The lists split Thai into words by machine, so compounds such as เช็คบิล (get the bill) or หวานน้อย (less sweet) can be missing. Judge those by hand.

## The taught words, most common first

The words in the conversations and their lessons on 1 January 2027, at every level. “Conversations” is how many a level 1 player needs each one in, counted as in the [recurrence report](recurrence-report.md); a dash means only higher levels are taught it. To add newly taught words, see `tools/word-ranks.js`. This table is a snapshot, derived from the two lists above and shared under CC BY-SA 4.0.

| Thai | Romanised | Meaning | Subtitles rank | Corpus rank | Conversations |
|---|---|---|---|---|---|
| ใช่ | châi | yes, that’s right | 1 | 133 | 19 |
| ไม่ | mâi | not | 2 | 9 | 75 |
| ของ | kǒhng | (joins a thing to its owner) of; belonging to | 286 | 5 | — |
| มี | mee | have; there is | 223 | 6 | 18 |
| จะ | jà | (before an action) going to; about to | 1,005 | 7 | — |
| ได้ | dâai | (after an action) can; (before one) got to, did | 28 | 10 | 28 |
| ให้ | hâi | give; for (someone); let | 1,002 | 11 | 5 |
| ไป | bpai | go | 30 | 13 | 21 |
| มา | maa | come | 175 | 14 | 11 |
| คน | khon | person; people | 71 | 18 | 11 |
| แล้ว | láew | (after an action) already; now | 26 | 20 | 31 |
| อยู่ | yùu | be (somewhere); still doing | 731 | 21 | — |
| จาก | jàag | from | 297 | 23 | — |
| ดี | dee | good | 25 | 52 | 8 |
| ต้อง | dtông | must; have to | 2,731 | 28 | — |
| ไม่เป็นไร | mâi-bpen-rai | never mind; no, thanks | 29 | — | 4 |
| ด้วย | dûay | (at the end) too; (in a request) would you | 302 | 29 | 1 |
| ขึ้น | kûen | go up; get on | 1,797 | 30 | 2 |
| มาก | mâag | very; a lot | 1,099 | 36 | 22 |
| ใช้ | chái | use | 1,181 | 38 | — |
| ทาง | taang | way; direction | 2,657 | 39 | 1 |
| ยัง | yang | still; not yet | 303 | 42 | 14 |
| อีก | ìig | more; another | 250 | 46 | 5 |
| หนึ่ง | nùeng | one | 236 | 47 | 5 |
| เข้า | kâo | go in; enter | 1,222 | 50 | 2 |
| เห็น | hěn | see | 1,279 | 57 | 2 |
| ตัว | dtua | one (of clothes) | 717 | 63 | 6 |
| ตกลง | dtòg-long | OK, it’s a deal; so then | 63 | 670 | 1 |
| ลง | long | go down; get off | 1,761 | 74 | 1 |
| แบบ | bàeb | design; style | 791 | 79 | 2 |
| ทุก | túg | every | 840 | 81 | 8 |
| ขอโทษ | kǒh-tôhd | sorry; excuse me | 83 | 1,660 | 7 |
| ก่อน | gòhn | first; before | 1,246 | 83 | 3 |
| ดู | duu | look at; watch | 343 | 86 | 1 |
| รู้ | rúu | know (a fact) | 1,104 | 88 | 2 |
| เอา | ao | take; want (a thing) | 1,248 | 89 | 20 |
| สอง | sǒng | two | 220 | 90 | 5 |
| หน้า | nâa | face; front; next (week, month) | 1,830 | 96 | 1 |
| จริงๆ | jing-jing | really; truly | 107 | — | 1 |
| รับ | ráb | receive; pick up; “I’ll have” | 2,798 | 110 | 1 |
| หา | hǎa | look for | 112 | 121 | 2 |
| พูด | pûud | speak | 1,146 | 112 | 2 |
| บ้าน | bâan | house; home | 1,002 | 113 | 6 |
| ใหม่ | mài | new; again | 4,186 | 114 | 9 |
| น้ำ | náam | water | 1,082 | 130 | 5 |
| เงิน | ngoen | money | 762 | 138 | 3 |
| ช่วย | chûay | help; please (do) | 1,934 | 140 | 11 |
| ขอ | kǒh | ask for; may I have | 1,228 | 143 | 11 |
| ใหญ่ | yài | big | 3,517 | 146 | 5 |
| ไม่ได้ | mâi dâai | didn’t; am not | 146 | — | 19 |
| พอ | poh | enough | 1,110 | 150 | 1 |
| เสีย | sǐa | broken (not working) | 13,739 | 155 | 2 |
| สี | sěe | colour | 6,515 | 161 | — |
| กิน | gin | eat | 2,064 | 170 | 11 |
| อาหาร | aa-hǎan | food | 1,948 | 179 | 2 |
| หลัง | lǎng | back (of the body) | 2,842 | 188 | 3 |
| จำนวน | jam-nuan | number; amount | 8,175 | 189 | 1 |
| ผ่าน | pàan | pass (a test or check); go past | 1,694 | 208 | 3 |
| ที่นี่ | têe-nêe | here | 210 | — | 1 |
| เปิด | bpòed | open; turn on | 1,528 | 220 | 8 |
| ชอบ | chôhb | like | 2,563 | 226 | 8 |
| ตรง | dtrong | straight; exactly at | 5,131 | 228 | 1 |
| วันนี้ | wan-née | today | 233 | 466 | 6 |
| ขนาด | kà-nàad | size (measurements) | 4,682 | 235 | 1 |
| เล็ก | lég | small | 2,340 | 248 | 3 |
| ยา | yaa | medicine | 1,884 | 260 | 2 |
| ลด | lód | reduce (a price) | 19,584 | 263 | 2 |
| ซื้อ | súe | buy | 9,419 | 266 | 5 |
| หมด | mòd | all gone; used up | 13,653 | 267 | 4 |
| พร้อม | próhm | ready | 662 | 274 | 1 |
| ใส่ | sài | put in; wear | 6,283 | 293 | 7 |
| ชั้น | chán | floor; storey | 495 | 296 | 2 |
| เปลี่ยน | bplìan | change; swap | 969 | 303 | 1 |
| รอบ | rôhb | departure (of a van); showing (of a film) | 1,537 | 338 | 2 |
| นอน | nohn | sleep; lie down | 5,230 | 343 | 1 |
| เกิน | goen | too (much); over | 5,884 | 345 | 2 |
| บริการ | boh-rí-gaan | service | 17,070 | 351 | 2 |
| ร้าน | ráan | shop; place to eat | 5,048 | 351 | 6 |
| ตัวอย่าง | dtua-yàang | sample; example | 7,920 | 358 | 1 |
| คืน | kuen | night; give back | 3,100 | 362 | 1 |
| อาการ | aa-gaan | symptom; condition | 22,238 | 364 | 1 |
| ที่อยู่ | têe-yùu | address | 4,086 | 375 | 1 |
| หัว | hǔa | head | 3,934 | 394 | 1 |
| แรง | raeng | strong; hard (a blow, the wind) | 11,182 | 396 | 1 |
| ตลาด | dtà-làad | market | 22,418 | 397 | 1 |
| ยก | yóg | lift | 7,044 | 407 | 1 |
| สัญญา | sǎn-yaa | contract; promise | 1,372 | 425 | 1 |
| รอ | roh | wait | 896 | 429 | 3 |
| ใกล้ | glâi | near | 6,943 | 439 | 1 |
| สิบ | sìb | ten | 3,663 | 440 | 3 |
| พรุ่งนี้ | prûng-née | tomorrow | 459 | 1,862 | 1 |
| สาย | sǎai | line; route | 3,234 | 461 | 1 |
| ตรวจ | dtrùad | inspect; check | 22,631 | 465 | 3 |
| เจ้าของ | jâo-kǒhng | owner | 15,473 | 473 | 1 |
| สวย | sǔay | pretty; beautiful | 1,542 | 483 | 4 |
| เจ้าหน้าที่ | jâo-nâa-têe | officer; official | 601 | 484 | 1 |
| ชม | chom | praise; compliment | 488 | 743 | 1 |
| เหลือ | lǔea | be left (over) | 5,649 | 503 | 1 |
| ขาว | kǎaw | white | 6,981 | 513 | 1 |
| สั่ง | sàng | order | 13,291 | 517 | 3 |
| ร้อน | róhn | hot | 1,606 | 520 | 3 |
| ประตู | bprà-dtuu | door | 2,328 | 525 | 3 |
| เต็ม | dtem | full | 10,447 | 530 | 2 |
| ปิด | bpìd | close; turn off | 2,819 | 550 | 4 |
| ใต้ | dtâi | under | 14,140 | 560 | — |
| สี่ | sèe | four | 830 | 563 | 4 |
| ตก | dtòg | fall; drop | 7,848 | 571 | 1 |
| จ่าย | jàai | pay | 14,266 | 581 | 1 |
| เย็น | yen | evening; cold (to touch) | 4,582 | 592 | 1 |
| ทะเล | tá-lay | sea | 5,855 | 603 | 1 |
| เก่า | gào | old (of things) | 9,491 | 620 | 3 |
| หน่อย | nòi | a bit; please | 644 | 658 | 6 |
| ตัด | dtàd | cut | 3,395 | 647 | 2 |
| หนัง | nǎng | film; leather; skin | 7,645 | 657 | 1 |
| ภาษี | paa-sěe | tax | — | 664 | 1 |
| ยื่น | yûen | hand in; submit | — | 676 | 1 |
| ไฟ | fai | light; fire; electricity | 1,670 | 677 | 2 |
| ติดต่อ | dtìd-dtòh | contact; get in touch | 5,751 | 684 | 1 |
| หนัก | nàg | heavy | 4,761 | 688 | 1 |
| ชา | chaa | tea | 1,351 | 698 | 1 |
| ลอง | lohng | try; try on | 3,263 | 704 | 5 |
| เสื้อ | sûea | shirt; top | 12,586 | 705 | 5 |
| น้ำมัน | nám-man | petrol, oil | 8,785 | 708 | 1 |
| ขา | kǎa | leg | 3,892 | 722 | 2 |
| กว้าง | gwâang | wide | 12,580 | 733 | 1 |
| เบา | bao | light; gentle | 7,255 | 734 | 1 |
| สั้น | sân | short (length) | 11,808 | 736 | 3 |
| บัญชี | ban-chee | account | 18,552 | 758 | 1 |
| เอกสาร | àyg-gà-sǎan | document | 9,592 | 769 | 1 |
| เที่ยว | tîaw | go somewhere for fun | 14,396 | 778 | 2 |
| เช้า | cháo | morning | 7,417 | 782 | 1 |
| โต๊ะ | dtó | table | 3,706 | 783 | 1 |
| ทุน | tun | money to start something with | — | 784 | 1 |
| กี่ | gèe | how many | — | 789 | 1 |
| ขวา | kwǎa | right (the side) | 796 | 1,533 | 2 |
| ฝน | fǒn | rain | 9,071 | 824 | 1 |
| ผู้ใหญ่ | pûu-yài | grown-ups; your elders | 21,582 | 851 | 1 |
| อนาคต | à-naa-kód | future | 3,486 | 865 | 1 |
| สาขา | sǎa-kǎa | branch (of a shop) | 15,773 | 869 | 1 |
| เชิญ | choen | please do (when you invite somebody) | 892 | 1,085 | 3 |
| ปรับปรุง | bpràb-bprung | improve; renovate | — | 918 | 2 |
| โรงพยาบาล | rohng-pá-yaa-baan | hospital | 2,300 | 932 | 1 |
| กลิ่น | glìn | smell | 10,437 | 936 | 1 |
| แนะนำ | náe-nam | recommend | 22,670 | 942 | 1 |
| แถม | tǎem | throw in for free | 6,848 | 947 | 1 |
| แขน | kǎen | arm | 10,462 | 966 | 1 |
| ไอ | ai | cough | 1,266 | 974 | 1 |
| ลูกค้า | lûug-káa | customer | 5,674 | 974 | 1 |
| พนักงาน | pá-nág-ngaan | member of staff | 11,685 | 983 | 2 |
| หวาน | wǎan | sweet | 7,108 | 1,003 | 3 |
| คัน | kan | itchy | 3,392 | 1,006 | 3 |
| นิดหน่อย | níd-nòi | a little | 1,020 | 2,438 | 2 |
| ซ้าย | sáai | left | 1,026 | 1,250 | 2 |
| สนุก | sà-nùg | fun; enjoy yourself | 5,811 | 1,034 | 4 |
| เจ็บ | jèb | hurt | 1,627 | 1,063 | 2 |
| กฎ | gòd | rule | 9,645 | 1,078 | 1 |
| บรรยากาศ | ban-yaa-gàad | atmosphere | 27,379 | 1,126 | 2 |
| สะอาด | sà-àad | clean | 15,573 | 1,128 | 1 |
| ท้อง | tóhng | belly; pregnant | 12,130 | 1,141 | 3 |
| ที่นั่ง | têe-nâng | seat | 16,200 | 1,153 | 1 |
| สถานี | sà-tǎa-nee | station | 5,244 | 1,155 | 2 |
| ฝาก | fàag | leave (something with someone) | — | 1,157 | 2 |
| ผัก | pàg | vegetable | 23,420 | 1,157 | 1 |
| หก | hòg | spill | 1,422 | 1,159 | 1 |
| สัญญาณ | sǎn-yaan | signal (on a phone) | 7,174 | 1,167 | 1 |
| ตัน | dtan | blocked | 6,809 | 1,172 | 1 |
| ฝีมือ | fěe-mue | skill; someone’s cooking | 34,683 | 1,180 | 1 |
| แอบ | àeb | do something in secret | — | 1,181 | 1 |
| หนาว | nǎao | cold (the weather, or how you feel) | 7,199 | 1,240 | 3 |
| ประกัน | bprà-gan | insurance | 38,448 | 1,245 | 1 |
| โอน | ohn | transfer | — | 1,273 | 1 |
| ต้นทุน | dtôn-tun | cost (what it costs the seller) | — | 1,280 | 1 |
| หลาน | lǎan | grandchild; niece or nephew | 15,580 | 1,281 | 1 |
| กลับบ้าน | glàb-bâan | take away | 1,331 | 1,302 | 1 |
| แผนที่ | pǎen-têe | map | 5,891 | 1,308 | 1 |
| หุ่น | hùn | shop dummy | 26,794 | 1,325 | 3 |
| เหนื่อย | nùeay | tired | 9,944 | 1,341 | 1 |
| บัตร | bàd | card; pass | 20,919 | 1,346 | 4 |
| แพง | paeng | expensive | 21,049 | 1,357 | 4 |
| น่ารัก | nâa-rág | cute; sweet | 1,449 | 1,357 | 1 |
| ลงทุน | long-tun | invest; put money in | — | 1,358 | 1 |
| แพ้ | páe | allergic; lose | 4,922 | 1,372 | 2 |
| ถุง | tǔng | bag | 11,693 | 1,375 | 3 |
| ตึก | dtùeg | building | 5,363 | 1,396 | 1 |
| จอด | jòhd | stop; park | 6,832 | 1,398 | 1 |
| กุ้ง | gûng | prawn, shrimp | 30,845 | 1,412 | 1 |
| เวที | way-tee | stage | 24,624 | 1,417 | 1 |
| อนุมัติ | à-nú-mád | approve (formal) | 24,674 | 1,420 | 1 |
| ปวด | bpùad | ache | — | 1,422 | 6 |
| ท่อ | tôh | pipe; drain | 20,216 | 1,500 | 1 |
| อร่อย | à-ròi | delicious | 1,682 | 1,504 | 4 |
| จริงจัง | jing-jang | serious; in earnest | 9,177 | 1,505 | 1 |
| ไหว้ | wâi | greet with palms together | — | 1,512 | 2 |
| เคารพ | kao-rób | respect | 25,703 | 1,522 | 1 |
| ก้ม | gôm | bend down; lower your head | 14,184 | 1,526 | 1 |
| ไข่ | kài | egg | 5,511 | 1,537 | 5 |
| เมื่อวาน | mûea-waan | yesterday | 1,542 | — | 3 |
| แน่น | nâen | packed; tight | 25,675 | 1,555 | 1 |
| ดับ | dàb | cut out; go out | 30,601 | 1,559 | 1 |
| ตรงข้าม | dtrong-kâam | opposite | 27,007 | 1,575 | 1 |
| บันได | ban-dai | ladder; stairs | 9,503 | 1,582 | 1 |
| ยกเลิก | yóg-lôeg | cancel | 4,085 | 1,606 | 1 |
| หัก | hàg | snap; broken off | 27,172 | 1,607 | 1 |
| เก้าอี้ | gâo-êe | chair | 11,310 | 1,608 | 1 |
| ป่วย | bpùay | ill | 8,174 | 1,613 | 1 |
| แขก | kàeg | guest; visitor | 8,194 | 1,616 | 1 |
| ทอด | tôhd | fry in oil | 27,017 | 1,622 | 1 |
| แปด | bpàed | eight | 2,416 | 1,622 | 2 |
| กางเกง | gaang-gayng | trousers | 11,093 | 1,663 | 1 |
| รถไฟ | ród-fai | train | 5,744 | 1,666 | 1 |
| กระจก | grà-jòg | mirror | 8,363 | 1,770 | 1 |
| คราวหน้า | kraao-nâa | next time | 1,774 | — | 1 |
| กำไร | gam-rai | profit | — | 1,776 | 1 |
| ค่าจ้าง | kâa-jâang | wages; pay (for a job) | — | 1,777 | 1 |
| บ่าย | bàai | afternoon | 5,389 | 1,801 | 1 |
| ป้าย | bpâai | sign | 19,268 | 1,827 | 1 |
| ลาก | lâag | tow; drag | — | 1,829 | 1 |
| กล้ามเนื้อ | glâam-núea | muscle | 26,015 | 1,867 | 1 |
| ยาง | yaang | tyre | 12,632 | 1,874 | 1 |
| ลาออก | laa-òhg | resign; leave a job | 8,651 | 1,877 | 2 |
| หมุน | mǔn | turn; spin | 4,461 | 1,889 | 1 |
| สูตร | sùud | recipe | 25,363 | 1,897 | 1 |
| ไหม้ | mâi | burnt | 30,221 | 1,909 | 1 |
| ห้องน้ำ | hôhng-náam | bathroom; toilet | 3,150 | 1,917 | 1 |
| พักผ่อน | pág-pòhn | rest | 7,902 | 1,934 | 1 |
| กล่อง | glòhng | box | 4,723 | 1,973 | 2 |
| ตัก | dtàg | scoop; serve (food) | — | 1,986 | 1 |
| ไหล่ | lài | shoulder | 31,339 | 2,018 | 1 |
| คำขอ | kam-kǒh | application; request (formal) | — | 2,023 | 2 |
| ถอด | tòhd | take off (shoes, clothes) | 16,933 | 2,035 | 1 |
| คบ | kób | go out with; be friends with | — | 2,045 | 1 |
| บริจาค | boh-rí-jàag | donate | — | 2,066 | 1 |
| รีด | rêed | iron (clothes) | 2,088 | 4,543 | 1 |
| ออกกำลังกาย | òhg-gam-lang-gaai | exercise; work out | 22,046 | 2,115 | 1 |
| หิว | hǐu | hungry | 7,041 | 2,119 | 1 |
| ยืด | yûed | stretch | — | 2,154 | 1 |
| ผนัง | pà-nǎng | wall (inside a building) | 38,876 | 2,161 | 1 |
| ภูเขา | puu-kǎo | mountain | 9,809 | 2,169 | 2 |
| ผู้ประกอบการ | pûu-bprà-gòhb-gaan | business owner (formal) | — | 2,185 | 2 |
| ทำบุญ | tam-bun | make merit | — | 2,194 | 1 |
| กุญแจ | gun-jae | key | 2,221 | 2,378 | 3 |
| ห่อ | hòh | wrap up; parcel | 20,127 | 2,229 | 2 |
| ขบวน | kà-buan | procession | — | 2,238 | 1 |
| อิ่ม | ìm | full (after eating) | — | 2,250 | 1 |
| ฉลอง | chà-lǒhng | celebrate | 8,833 | 2,285 | 1 |
| ซ่อม | sôhm | repair; fix | 36,520 | 2,288 | 4 |
| แป้ง | bpâeng | flour; powder | 29,287 | 2,294 | 1 |
| รสชาติ | ród-châad | taste; flavour | 20,487 | 2,329 | 1 |
| เอียง | iang | crooked; leaning | — | 2,369 | 1 |
| ตัวอักษร | dtua-àg-sǒhn | letter (of the alphabet) | 6,799 | 2,369 | 1 |
| สามสิบ | sǎam-sìb | thirty | 14,679 | 2,371 | 1 |
| ภูมิใจ | puum-jai | proud | 19,327 | 2,395 | 1 |
| ทางออก | taang-òhg | exit | 9,332 | 2,403 | 1 |
| สำเนา | sǎm-nao | photocopy | 31,768 | 2,413 | 1 |
| ถ่ายรูป | tàai-rûub | take a photo | 12,288 | 2,417 | 1 |
| เหมา | mǎo | buy the whole lot | 37,504 | 2,424 | 1 |
| ควาย | kwaai | buffalo | — | 2,427 | 3 |
| นวด | nûad | massage | 29,804 | 2,482 | 1 |
| ข้างนอก | kâang-nôhg | outside | 3,087 | 2,505 | 1 |
| ผัด | pàd | stir-fry | — | 2,528 | 1 |
| กับข้าว | gàb-kâaw | dishes to eat with rice | — | 2,548 | 1 |
| มารยาท | maa-rá-yâad | manners | 40,825 | 2,561 | 1 |
| เสียดาย | sǐa-daai | what a shame | 10,686 | 2,579 | 1 |
| เมล็ด | má-léd | seed | — | 2,635 | 1 |
| ยืม | yuem | borrow | 33,597 | 2,642 | 1 |
| รั้ว | rúa | fence | 38,060 | 2,644 | 1 |
| น้ำใจ | náam-jai | kindness; generosity | — | 2,646 | 1 |
| สุก | sùg | ripe | 21,908 | 2,671 | 1 |
| คุ้ม | kúm | worth it; good value | — | 2,695 | 1 |
| พริก | príg | chilli | 33,265 | 2,723 | 1 |
| รหัส | rá-hàd | password; code | 2,747 | 2,897 | 1 |
| เกลือ | gluea | salt | 7,759 | 2,776 | 1 |
| เซ็น | sen | sign (your name) | 6,794 | 2,780 | 2 |
| ซ้อม | sóhm | rehearse; practise | 18,477 | 2,786 | 2 |
| เปื้อน | bpûean | stained; dirty | — | 2,800 | 1 |
| รั่ว | rûa | leak | — | 2,829 | 1 |
| แอร์ | ae | air conditioner | 13,716 | 2,834 | 1 |
| ปาร์ตี้ | bpaa-dtêe | party | 2,846 | 5,583 | 1 |
| ใจดี | jai-dee | kind | 9,624 | 2,906 | 1 |
| ฝุ่น | fùn | dust | 22,036 | 2,912 | 1 |
| ค่าธรรมเนียม | kâa-tam-niam | fee | 42,812 | 2,914 | 1 |
| กำ | gam | bunch; handful | — | 2,930 | 1 |
| ศาลา | sǎa-laa | roadside shelter; open pavilion | — | 2,936 | 1 |
| แมลง | má-laeng | insect | 9,687 | 2,939 | 1 |
| น้ำแข็ง | nám-kǎeng | ice | 7,789 | 2,961 | 1 |
| ดิบ | dìb | unripe | — | 2,964 | 1 |
| ติดตั้ง | dtìd-dtâng | install; put up | — | 2,977 | 1 |
| ร้องเรียน | róhng-rian | make a complaint | — | 3,006 | 1 |
| ชิม | chim | taste (to check) | 4,613 | 3,013 | 2 |
| พัสดุ | pád-sà-dù | parcel | — | 3,046 | 4 |
| เครื่องดื่ม | krûeang-dùem | drink (something to drink) | 9,815 | 3,082 | 1 |
| พัง | pang | broken; ruined | 11,791 | 3,109 | 1 |
| พับ | páb | fold | 20,256 | 3,152 | 1 |
| แขวน | kwǎen | hang up | — | 3,157 | 1 |
| เลี้ยว | líaw | turn | 7,992 | 3,196 | 2 |
| หั่น | hàn | slice; cut up | — | 3,201 | 1 |
| พายุ | paa-yú | storm | 16,668 | 3,208 | 1 |
| อบ | òb | bake | — | 3,216 | 1 |
| ความลับ | kwaam-láb | secret | 3,218 | — | 1 |
| หยด | yòd | drip; a drop | 19,936 | 3,228 | 1 |
| หมวก | mùag | hat | 10,115 | 3,230 | 1 |
| ปุ๋ย | bpǔi | fertiliser | — | 3,244 | 1 |
| ตั๋ว | dtǔa | ticket | 11,496 | 3,263 | 1 |
| รก | róg | cluttered; messy | — | 3,281 | 1 |
| พาย | paai | pie | 4,794 | 3,310 | 1 |
| เมื่อกี้ | mûea-gêe | just now; a moment ago | 4,202 | 3,341 | — |
| ชดเชย | chód-choei | make up for something | — | 3,358 | 1 |
| ระเบียง | rá-biang | terrace; balcony | — | 3,366 | 1 |
| เสิร์ฟ | sòef | serve (food, drinks) | — | 3,374 | 1 |
| รูปถ่าย | rûub-tàai | photo | 10,404 | 3,474 | 1 |
| เครื่องยนต์ | krûeang-yon | engine | 11,220 | 3,540 | 1 |
| ส่วนผสม | sùan-pà-sǒm | ingredient | — | 3,548 | 1 |
| สะกด | sà-gòd | spell | 41,384 | 3,648 | 1 |
| ปั่น | bpàn | blended | — | 3,673 | 1 |
| ขาดทุน | kàad-tun | make a loss | — | 3,683 | 1 |
| เงินสด | ngoen-sòd | cash | 5,016 | 3,749 | 2 |
| เพดาน | pay-daan | ceiling | 37,858 | 3,776 | 2 |
| เปรี้ยว | bprîaw | sour | — | 3,780 | 2 |
| ท่วม | tûam | to flood | — | 3,794 | 1 |
| แบน | baen | flat | — | 3,795 | 1 |
| บวม | buam | swollen | — | 3,899 | 1 |
| สับ | sàb | chop finely | 16,657 | 3,937 | 1 |
| ตู้เย็น | dtûu-yen | fridge | 31,384 | 4,080 | 1 |
| กลอง | glohng | drum | 13,864 | 4,104 | 1 |
| น้ำพริก | nám-príg | chilli dip | — | 4,141 | 1 |
| หุ้นส่วน | hûn-sùan | business partner | 11,709 | 4,172 | 2 |
| ปากกา | bpàag-gaa | pen | 9,226 | 4,210 | 1 |
| โสด | sòhd | single; not in a relationship | 10,144 | 4,273 | 1 |
| ชั่ง | châng | weigh | — | 4,293 | 1 |
| เมื่อย | mûeay | stiff; achy | — | 4,298 | 1 |
| กระเทียม | grà-tiam | garlic | 35,301 | 4,345 | 2 |
| กรอก | gròhg | fill in (a form) | — | 4,374 | 1 |
| โซฟา | soh-faa | sofa | 17,638 | 4,401 | 1 |
| เค็ม | kem | salty | — | 4,414 | 2 |
| มะนาว | má-naao | lime | 34,592 | 4,472 | 2 |
| วิว | wiw | view | 32,423 | 4,502 | 1 |
| คับ | káb | too tight | 12,879 | 4,555 | 1 |
| ถาด | tàad | tray | 30,472 | 4,561 | 1 |
| น้ำปลา | nám-bplaa | fish sauce | — | 4,638 | 2 |
| นั่งเล่น | nâng-lên | sit and relax | — | 4,657 | 1 |
| เผ็ด | pèd | spicy | 32,646 | 4,839 | 1 |
| ตะกร้า | dtà-grâa | basket | — | 4,843 | 1 |
| เก็บเกี่ยว | gèb-gìaw | harvest | — | 4,864 | 1 |
| มะม่วง | má-mûang | mango | — | 4,957 | 3 |
| เนย | noei | butter | 22,574 | 5,006 | 1 |
| แซว | saew | tease | — | 5,154 | 1 |
| ฤกษ์ | rôeg | lucky time (to start something) | — | 5,159 | 1 |
| ค่าปรับ | kâa-bpràb | fine (money you pay) | — | 5,170 | 1 |
| ขม | kǒm | bitter | — | 5,236 | 2 |
| เสื่อ | sùea | woven mat | — | 5,342 | 1 |
| ผื่น | pùen | rash | — | 5,692 | 1 |
| มุ้ง | múng | mosquito net | — | 5,915 | 1 |
| เกลี้ยง | glîang | with nothing left (a plate) | — | 5,971 | 1 |
| กระสอบ | grà-sòhb | sack | — | 6,032 | 1 |
| คั่ว | kûa | roast (coffee, nuts) | — | 6,038 | 1 |
| ตัดผม | dtàd-phǒm | have a haircut | — | 6,140 | 1 |
| เหน็บ | nèb | pins and needles | — | 6,141 | 1 |
| ใจร้อน | jai-róhn | hot-tempered; impatient | 34,500 | 6,183 | 1 |
| ทำเล | tam-lay | location (for a business) | — | 6,497 | 1 |
| หมดอายุ | mòd-aa-yú | out of date | — | 6,609 | 1 |
| ไฟฉาย | fai-chǎai | torch | 21,891 | 6,629 | 1 |
| เปล | bplay | hammock | 34,457 | 6,686 | 1 |
| เลี่ยน | lîan | too rich; greasy | — | 6,829 | 1 |
| ทาสี | taa-sěe | paint (walls, furniture) | — | 6,865 | 2 |
| เคล็ด | kléd | sprained; strained | — | 6,875 | 1 |
| ลิฟต์ | líb | lift | — | 6,906 | 1 |
| ใบเสร็จ | bai-sèd | receipt | 33,433 | 6,929 | 2 |
| กองไฟ | gohng-fai | campfire | — | 6,968 | 1 |
| พัดลม | pád-lom | fan | — | 7,026 | 1 |
| หน้าม้า | nâa-máa | fringe | — | 7,693 | 1 |
| ทุเรียน | tú-rian | durian | — | 7,696 | 1 |
| ทะเบียนบ้าน | tá-bian-bâan | house registration document | — | 7,823 | 1 |
| ตะปู | dtà-bpuu | nail (the metal kind) | 34,674 | 7,923 | 1 |
| พาสปอร์ต | páad-bpòhd | passport | 9,908 | 7,937 | 2 |
| คุกกี้ | kúg-gêe | biscuit; cookie | 21,964 | 7,957 | 1 |
| ทางด่วน | taang-dùan | expressway | — | 8,001 | 1 |
| ปลาร้า | bplaa-ráa | fermented fish | — | 8,005 | 1 |
| วันเสาร์ | wan-sǎo | Saturday | 8,022 | — | 1 |
| ตรงไป | dtrong-bpai | go straight on | 8,148 | — | 1 |
| เจ๊ง | jéng | go bust (informal) | 39,662 | 8,187 | 1 |
| ทางแยก | taang-yâeg | fork in the road; junction | — | 8,197 | 1 |
| ถุงมือ | tǔng-mue | gloves | 12,473 | 8,232 | 1 |
| สแกน | sà-gaen | scan (a QR code) | 16,526 | 8,300 | 1 |
| วันอาทิตย์ | wan-aa-tíd | Sunday | 8,332 | — | 1 |
| อะไหล่ | à-lài | spare part | — | 8,526 | 1 |
| เอกซเรย์ | èg-sá-ray | X-ray | — | 8,539 | 1 |
| มัดจำ | mád-jam | deposit; pay a deposit | — | 8,582 | 1 |
| ตวง | dtuang | measure out (water, flour) | — | 8,745 | 1 |
| นอนไม่หลับ | nohn-mâi-làb | can’t sleep | 8,935 | — | 1 |
| ท้องเสีย | tóhng-sǐa | have diarrhoea | — | 8,958 | 1 |
| เสียงดัง | sǐang-dang | noisy; loud | 9,079 | — | 1 |
| ไฟแดง | fai-daeng | traffic lights; red light | 17,531 | 9,232 | 1 |
| สนิม | sà-nǐm | rust | — | 9,301 | 1 |
| ฝักบัว | fàg-bua | shower | — | 9,607 | 1 |
| ขายส่ง | kǎai-sòng | sell wholesale | — | 9,646 | 1 |
| กุ้งแห้ง | gûng-hâeng | dried shrimp | — | 9,697 | 1 |
| โกโก้ | goh-gôh | cocoa | — | 9,838 | 2 |
| กลมกล่อม | glom-glòhm | well balanced (taste) | — | 10,240 | 1 |
| เวียนหัว | wian-hǔa | dizzy | 24,966 | 10,242 | 1 |
| โลโก้ | loh-gôh | logo | — | 10,787 | 1 |
| น้ำมันเครื่อง | nám-man-krûeang | engine oil | — | 10,790 | 1 |
| ใบพัด | bai-pád | fan blade; propeller | — | 11,079 | 1 |
| เล็ม | lem | trim | — | 11,598 | 1 |
| ทิป | tíb | tip (for service) | 22,393 | 11,864 | 1 |
| ถอนเงิน | tǒhn-ngoen | withdraw money | — | 12,255 | 1 |
| เตาอบ | dtao-òb | oven | — | 12,278 | 1 |
| แบต | bàed | battery | — | 12,722 | 1 |
| กาน้ำ | gaa-náam | kettle | — | 13,111 | 1 |
| หูตึง | hǔu-dtueng | hard of hearing | — | 13,132 | 1 |
| ตอนเด็ก | dtohn-dèg | as a child | 13,485 | — | 1 |
| ห้องครัว | hôhng-krua | kitchen | 13,556 | — | 1 |
| หลงทาง | lǒng-taang | get lost | 13,916 | — | 1 |
| เตาแก๊ส | dtao-gáed | gas stove | — | 13,977 | 1 |
| เล่าเรื่อง | lâo-rûeang | tell a story; say what happened | 14,774 | — | 1 |
| นมข้น | nom-kôn | condensed milk | — | 15,808 | 1 |
| ไฟดับ | fai-dàb | power cut; the power goes off | 16,624 | — | 1 |
| ถุงเท้า | tǔng-táao | socks | 16,706 | — | 1 |
| ผ้าห่ม | pâa-hòm | blanket | 18,622 | — | 2 |
| พับเพียบ | páb-pîab | sit with both legs to one side | — | 18,950 | 1 |
| รีวิว | ree-wiw | review | — | 19,028 | 1 |
| เข้าใจผิด | kâo-jai-pìd | misunderstand | 19,120 | — | 2 |
| เครื่องคิดเลข | krûeang-kíd-lâyg | calculator | — | 19,132 | 1 |
| ล้างจาน | láang-jaan | do the washing-up | 19,455 | — | 1 |
| แมลงสาบ | má-laeng-sàab | cockroach | 21,015 | — | 1 |
| กาแฟดำ | gaa-fae-dam | black coffee | 28,385 | 21,024 | 2 |
| สว่าน | sà-wàan | electric drill | — | 22,653 | 1 |
| โคมไฟ | kohm-fai | lantern | 23,511 | — | 1 |
| ไซซ์ | sái | size | — | 24,320 | 1 |
| รถตู้ | ród-dtûu | van (for passengers) | 25,301 | — | 1 |
| ซักผ้า | ság-pâa | do the laundry | 25,328 | — | 1 |
| แม่แรง | mâe-raeng | jack (for lifting a car) | — | 25,498 | 1 |
| หาไม่เจอ | hǎa-mâi-joe | can’t find it | 25,904 | — | 1 |
| ปั๊มน้ำมัน | bpám-nám-man | petrol station | 27,700 | — | 1 |
| ขี้อาย | kêe-aai | shy | 29,828 | — | 1 |
| ครัวซองต์ | krua-sohng | croissant | 30,019 | — | 1 |
| ชาเย็น | chaa-yen | Thai iced tea (with milk) | 32,953 | — | 2 |
| ลูกประคบ | lûug-bprà-kób | herbal compress | — | 33,531 | 1 |
| เสื้อกันหนาว | sûea-gan-nǎao | warm jacket or jumper | 35,533 | — | 1 |
| บัตรประชาชน | bàd-bprà-chaa-chon | Thai ID card | 38,049 | — | 1 |
| ของฝาก | kǒhng-fàag | gifts to take back from a trip | 38,078 | — | 1 |
| ห้ามสูบบุหรี่ | hâam-sùub-bù-rèe | no smoking | 38,182 | — | 1 |
| รถติด | ród-dtìd | traffic jam | 38,838 | — | 1 |
| ออเดอร์ | oh-dôe | order (from a customer) | 40,163 | — | 1 |
| เติมเงิน | dtoem-ngoen | top up | — | — | 1 |
| ถุงผ้า | tǔng-pâa | cloth bag | — | — | 1 |
| หวานน้อย | wǎan-nói | less sweet | — | — | 2 |
| เช็คบิล | chég-bin | get the bill | — | — | 1 |
| ห้องลอง | hôhng-lohng | fitting room | — | — | 1 |
| คืนของ | kuen-kǒhng | return something | — | — | 1 |
| ล้างแอร์ | láang-ae | clean the air con | — | — | 1 |
| ค่าไฟ | kâa-fai | electricity bill | — | — | 1 |
| เกลือแร่ | gluea-râe | rehydration salts | — | — | 1 |
| หลังอาหาร | lǎng-aa-hǎan | after meals | — | — | 1 |
| นัดหมอ | nád-mǒh | doctor’s appointment | — | — | 1 |
| ใบสั่งยา | bai-sàng-yaa | prescription | — | — | 1 |
| ใบสมัคร | bai-sà-màg | application form | — | — | 1 |
| บัตรคิว | bàd-kiw | queue ticket | — | — | 1 |
| ลู่วิ่ง | lûu-wîng | treadmill | — | — | 1 |
| ดัมเบล | dam-ben | dumbbell | — | — | 1 |
| ต่อวีซ่า | dtòh-wee-sâa | extend a visa | — | — | 1 |
| ใบอนุญาตทำงาน | bai-à-nú-yâad-tam-ngaan | work permit | — | — | 1 |
| ก๊อกน้ำ | góhg-náam | tap | — | — | 1 |
| เครื่องทำน้ำอุ่น | krûeang-tam-nám-ùn | water heater | — | — | 1 |
| เป็นไข้ | bpen-kâi | have a fever | — | — | 1 |
| เจ็บคอ | jèb-koh | have a sore throat | — | — | 1 |
| น้ำมูกไหล | nám-mûug-lǎi | have a runny nose | — | — | 1 |
| เลขห้อง | lâyg-hôhng | room number | — | — | 1 |
| คีย์การ์ด | kee-gáad | key card | — | — | 1 |
| เครื่องซักผ้า | krûeang-ság-pâa | washing machine | — | — | 1 |
| ตู้เอทีเอ็ม | dtûu-ay-tee-em | cash machine | — | — | 1 |
| ยาแก้ไอ | yaa-gâe-ai | cough medicine | — | — | 1 |
| ยาเม็ด | yaa-méd | pill | — | — | 1 |
| แบบฟอร์ม | bàeb-fohm | form | — | — | 1 |
| รถเข็น | ród-kěn | trolley | — | — | 1 |
| หม้อหุงข้าว | môh-hǔng-kâaw | rice cooker | — | — | 1 |
| ตารางเวลา | dtaa-raang-way-laa | timetable | — | — | 1 |
| ต่อรถ | dtòh-ród | change (to another bus or van) | — | — | 1 |
| เมารถ | mao-ród | carsick | — | — | 1 |
| กระเป๋าเป้ | grà-bpǎo-bpây | backpack | — | — | 1 |
| ตกรถ | dtòg-ród | miss a bus, van or train | — | — | 1 |
| เช็คอิน | chég-in | check in | — | — | 1 |
| ดูดาว | duu-daao | look at the stars | — | — | 1 |
| รถทัวร์ | ród-tua | coach | — | — | 1 |
| รถเสีย | ród-sǐa | break down (on the road) | — | — | 1 |
| ยางอะไหล่ | yaang-à-lài | spare tyre | — | — | 1 |
| แมลงทอด | má-laeng-tôhd | fried insects | — | — | 1 |
| เมล็ดกาแฟ | má-léd-gaa-fae | coffee beans | — | — | 1 |
| ต่อราคา | dtòh-raa-kaa | haggle; bargain | — | — | 2 |
| จัดส่ง | jàd-sòng | deliver (goods) | — | — | 1 |
| ใบอนุญาต | bai-à-nú-yâad | permit; licence | — | — | 2 |
| ขายดี | kǎai-dee | sell well | — | — | 1 |
| ตั้งราคา | dtâng-raa-kaa | set a price | — | — | 1 |
| อย่างละ | yàang-lá | (so many) of each | — | — | 1 |
| ความสะอาด | kwaam-sà-àad | cleanliness | — | — | 1 |
| ใบรับรองแพทย์ | bai-ráb-rohng-pâed | medical certificate | — | — | 2 |
| ถังดักไขมัน | tǎng-dàg-kǎi-man | grease trap | — | — | 1 |
| ต่อคิว | dtòh-kiw | queue up; join the queue | — | — | 1 |
| เงินย่อย | ngoen-yôi | small change (coins, small notes) | — | — | 1 |
| คิวอาร์โค้ด | kiw-aa-kóhd | QR code | — | — | 1 |
| ยอดขาย | yôhd-kǎai | sales; takings | — | — | 1 |
| ลูกค้าประจำ | lûug-káa-bprà-jam | regular (customer) | — | — | 1 |
| แนะนำตัว | náe-nam-dtua | introduce yourself | — | — | 1 |
| เปลี่ยนเรื่อง | bplìan-rûeang | change the subject | — | — | 1 |
| สำนักงานเขต | sǎm-nág-ngaan-kàyd | district office | — | — | 1 |
| สั่งทำ | sàng-tam | have something made to order | — | — | 1 |
| ผ้ากันเปื้อน | pâa-gan-bpûean | apron | — | — | 1 |
| ตัดริบบิ้น | dtàd-ríb-bîn | cut the ribbon | — | — | 2 |
| เบรกเกอร์ | bràyg-gôe | circuit breaker | — | — | 1 |
| ผู้ติดตาม | pûu-dtìd-dtaam | follower (online) | — | — | 1 |
| คอมเมนต์ | kohm-mén | comment (online) | — | — | 2 |
| คำชม | kam-chom | compliment | — | — | 1 |
| ช้อนกลาง | chóhn-glaang | serving spoon | — | — | 1 |
