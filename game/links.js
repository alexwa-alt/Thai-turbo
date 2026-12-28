// CONTENT ONLY. How words travel between places.
// ALSO: words that belong to one place but are just as useful in another. They are introduced wherever you meet them first.
const ALSO=Object.fromEntries(`bts: rian jaai
super: rian taem gradtignaam
salon: jaai
cafe: ngoensod sagaen gradtignaam
food: glabbaan jaai sagaen
taxi: ngoentohn rian
mall: taem jaai baised grajog
condo: rahad bad sia changbpaa
pharm: aagaan pill wianhua pae baisangyaa naagaag
clinic: klinig aicough tohngsia pueen pae baisangyaa payaabaan
hospital: aagaan khonkai syringe buam maitao pae badkiw
bank: ngoensod sensign rahad samnao
gym: mueay paakonnuu rohngtaao pagpohn
massage: paakonnuu kled pagpohn gaoii
immig: badkiw bpaaggaa kaatamniam baisamag
market: ngoensod rian tungpaa
kitchen: sang chegbin pae
garage: jaai
temple: ngoensod rohngtaao
hbath: grajog sabuu yaasaphom yaasiifan paakonnuu leak
hkitchen: kiang jaan gaew dto sia dtan
hliving: ae paamaan mohn bplag sia yod
hbed: dtiang mohn paahom paamaan bparohd pagpohn
hlaundry: suea gaanggeeng galamang dtaag maikwaen sia
hdoor: bpradtuu lif pasadu rohngtaao gunjae rahad`.split('\n').map(r=>{const [p,w]=r.split(': ');return [p,w.split(' ')]}));
// LINKS: words that are close in meaning. Row: title | the difference | id = a situation where that word is the one to use | ...
const LINKS=`Where to get treated|They go up in size. A ráan-kǎai-yaa sells medicine, a klí-nìg has a doctor, and a rohng-pá-yaa-baan has beds and A&E.|raankaaiyaa=You just need to buy something for a cough.|klinig=You want a quick look from a doctor near home.|rohngpayaabaan=You need an operation and a bed for the night.
Medicine|yaa-méd is any tablet. The others say what the medicine is for: gâe means fix, so yaa-gâe-bpùad fixes pain.|pill=You want tablets, not syrup.|yaagaebpuad=Your head hurts.|yaagaeai=You can’t stop coughing.|widtaamin=You feel fine and want to stay that way.
Covering an injury|From small to serious.|plaaddtoe=You have a paper cut.|bandage=A long graze needs wrapping up.|fueag=The bone is broken.
Aches and pains|mûeay is tired muscles, kléd is a twisted joint, buam is what you can see.|mueay=Your legs are tired after a day of walking.|kled=You twisted your ankle.|buam=Your finger is twice its normal size.
Help with walking|One you lean on, one you sit in.|maitao=You can walk but need something to lean on.|wiuchae=You can’t walk at all today.
Checking your body|One measures heat, the other pressure.|bparohd=You think you have a fever.|kwaamdan=The nurse puts a cuff round your arm.
Rubbing it in|Both go on with taa, rub on.|kreemgandaed=You’re about to spend the day at the beach.|yaamohng=Your neck is stiff and you want something hot and minty.
Forms|bàeb-fohm is any form. bai-sà-màg is for joining or applying.|baebfohm=The officer hands you something to fill in.|baisamag=You want to join a gym or apply for a job.
Papers that start with bai|bai counts and names sheets of paper.|baised=You want proof that you paid.|baisangyaa=The doctor writes down what medicine you need.|baianuyaad=Your employer needs this before you can start work.
Cards|bàd is any card. The longer names say which.|bad=You tap it to get through the gate.|badkreedid=You buy now and pay next month.|keegaad=You need it to get into your building.
Tickets|dtǔa lets you travel or go in. bàd-kiw only gives you your turn.|btua=You are paying for one journey.|badkiw=You are waiting for your number to be called.
Money in your hand|All three are cash, seen differently.|ngoensod=The shop doesn’t take cards.|rian=The machine won’t take notes.|ngoentohn=You paid too much and want the rest back.
Paying|jàai works anywhere. chég-bin is for the end of a meal.|jaai=You ask the shop if you can use a card.|chegbin=You have finished eating and want to leave.
Costs that start with kâa|kâa means the cost of something.|kaatamniam=The bank charges you for sending money.|kaachao=You pay your landlord every month.|kaafai=You had the air con on all month.
Moving money|Out to someone else, out to you, or onto a card.|ohn=You send money to a friend’s account.|tohnngoen=You take cash out of your account.|dtoemngoen=Your travel card is empty.
Carrying things|tǔng is thin, grà-bpǎo closes, dtà-grâa is stiff and open.|tungpaa=You don’t want plastic at the supermarket.|grabpao=You keep your wallet and phone in it.|grabpaodoentaang=You are flying home for two weeks.|dtagraa=You carry fruit in it, and it keeps its shape.
Two wheels|One has an engine.|jaggrayaan=You have to pedal.|mohdtoesai=You wear a helmet and hold on tight.
Vehicles to call|Pick by comfort, fun or need.|tagsii=It’s raining and you want air con.|dtugdtug=You want the breeze and don’t mind bargaining.|rodpayaabaan=Someone has collapsed.
No room|Three kinds of tight.|naen=You can’t move on the train.|kab=The shirt won’t button up.|roddtid=The cars haven’t moved for ten minutes.
A better price|A lower price, something extra, or the whole lot.|lod=You ask for ten baht off.|taem=You buy one and get one free.|mao=You take everything on the stall for one price.
Cloth that starts with pâa|pâa is cloth. The second half says what it does.|paakonnuu=You have just had a shower.|paahom=You are cold in bed.|paamaan=The sun is coming in through the window.
Food to go|glàb-bâan is said when you order. hòh is for wrapping up what’s left.|glabbaan=You order a coffee and won’t be staying.|hoh=You couldn’t finish your dinner.
Machines in a cabinet|dtûu is any cabinet or machine you stand at.|tuukaai=You need to get on the Skytrain.|dtuuatm=You need cash.
Getting up and over|Moving steps, a box, or a bridge.|bandailuean=You stand still and the steps move.|lif=You press a button for the eighth floor.|sapaanloi=You need to cross a busy road.|bandainiifai=The lift is out of order and you live upstairs.
At the hairdresser|dtàd-phǒm is the whole haircut. lem only tidies the ends.|dtadphom=You want a proper haircut.|lem=You like the length and only want the ends tidied.
Oil|nám-man is oil. Engines have their own.|oil=A light comes on in your truck.|naammannuad=You are lying down and about to relax.
The way out|A way out of a station, or the thing you open.|taangohg=You are looking for number three at the station.|bpradtuu=You need it opened because your hands are full.
Something to drink from|One stays on the table, one goes with you.|gaew=You ask for another one at the restaurant.|gradtignaam=You take your own to work every day.
Ways to be broken|Thai picks the word by what the thing is made of. sǐa is for anything that has stopped working.|dtaeg=You drop a glass on the floor.|hag=You sit down and the chair leg goes.|kaad=You catch your shirt on a nail.|sia=You press the button and nothing happens.
Trouble with water|Too much, too slowly, or not at all.|leak=There is a puddle under the pipe.|yod=You hear one drop after another all night.|dtan=The water won’t go down the drain.
Things you wash in|àang is a fixed basin. A gà-lá-mang is one you can carry.|aanglaangnaa=You are about to brush your teeth.|aanglaangjaan=You have a pile of dirty plates.|galamang=You are washing a shirt by hand.
Cooking with oil|A little oil and lots of stirring, or enough oil to cover it.|pad=You want your vegetables done in two minutes.|tohd=You want the chicken crisp all over.
Cutting food|hàn makes slices or pieces. sàb goes on until it is tiny.|han=You are putting cucumber on a plate.|sab=You need the pork as fine as mince.
On and off|One pair for doors, lights and machines alike.|bpoed=You are hot and there is a fan in the corner.|bpid=You are the last to leave the room.
Getting clothes clean|In the order you do them.|sagpaa=Everything in the basket is dirty.|dtaag=The clothes have just come out of the machine, wet.|riid=The shirt is dry but creased.|pab=It is ready to go in a drawer.
Sticks around the house|Names that start with mái are often a stick that does a job.|maigwaad=There is dust and hair on the floor.|maituupuen=You have spilled juice on the floor.|maikwaen=You want to put a jacket away without creasing it.|maineeb=It is windy and your washing might blow away.
What goes in the wash|pǒng is powder, nám-yaa is liquid.|pongsagfohg=It takes the dirt out.|bprabpaanum=Your towels feel rough and you want them to smell nice.
Shoes|rohng-táao is any shoes. Add dtàe for the ones you slip on.|rohngtaao=You take them off before you go into any house.|rohngtaaodtae=You are only going down to the shop for milk.
Keeping dry|One you hold, one you wear.|rom=You are walking to the station in the rain.|sueagunfon=You are on a motorbike in the rain and need both hands.
Pillows|mǒhn is for your head. mǒhn-kâang is long, to hold on to.|mohn=You put your head on it.|mohnkaang=You put your arms and legs around it all night.
Things in pots|One is just to look at. You can eat the other.|maigrataang=You want something green for the kitchen shelf.|gaprao=You want to cook it with pork and chilli.
Coming down with something|Say where it is: nose, throat or your whole body.|bpenkai=You feel hot, and the thermometer says 38.5.|naammuuglai=You have used up a whole box of tissues.|jebkoh=It hurts when you swallow.`.split('\n').map(r=>{const [title,note,...m]=r.split('|');return {title,note,m:m.map(x=>{const i=x.indexOf('=');return {id:x.slice(0,i),cue:x.slice(i+1)}})}});
