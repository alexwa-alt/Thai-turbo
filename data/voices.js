// Real voices (src/47-real-voices.js).
// lines: the fast-ears lines read aloud by people, by their everyday form in data/fast.js, in reading order. Once anyone has recorded them, add new ones at the end only.
// clips: MADE BY tools/voices.py. Don't edit it by hand. One row for each line a person read, once somebody has listened and agreed the words:
//   {k: the line, p: person number, c: [start, end] of the careful reading in seconds, e: [start, end] of the everyday one, and if they said it another way: fth, from, gap}
// The recordings (game/voices/) and people's names are never kept here, because this file is public.
MORE.voices={lines:`ไปละนะ
กินข้าวยัง
จริงป่ะ
เค้าไม่อยู่
ทำไงดี
ไรนะ
งี้ก็ได้
ไม่มีตังค์
ใก้ถึงละ
เรียนมหาลัย
เติมเงินเท่าไหร่ดี
รอนานรึยัง
จะไปยังไงดี
นั่งมอไซค์เร็วกว่า
เผ็ดมะ
ยี่บห้าบาท
หวานไปป่าว
เจอกันเมื่อไหร่ดี
ลิฟต์เสียอีกละ
โลละเท่าไหร่
ขายอะไรมั่ง
เป็นไงบ้าง
ฝนจะตกรึเปล่า
น้ำท่วมเหรอ
ลุงอยู่โรงบาล
พุ่งนี้ไปวัดกัน
งั้นไปก่อนนะ
เปิดปะตูหน่อย
กับบ้านกัน
อยู่ไหนแล้ว`.split('\n'),
clips:[]};
