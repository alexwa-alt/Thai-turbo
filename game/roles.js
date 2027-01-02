// CONTENT ONLY. Who the learner is in each conversation | one idea for a first reply, in English, so the Thai is left to them.
const ROLES=Object.fromEntries(`bts|You’re a passenger who wants to get to the river.|Say you want to go to the river, and ask how to get there.
super|You’re at the till with a full basket.|Say whether you need a bag, and how you’d like to pay.
salon|You’re in the chair for a haircut.|Say how short you want it, and one thing you don’t want.
cafe|You’re a customer who is particular about coffee.|Order a drink. Say hot or iced, and how sweet.
food|You’re eating out with a friend who has a food allergy.|Say how many of you there are, and that you haven’t booked.
taxi|You’re the passenger, on your way home.|Say where you live, and ask about the traffic.
mall|You’re a customer looking for a shirt.|Say what you’re looking for, what it’s for and the colour you like.
condo|You live on the eighth floor and two things in your flat are wrong.|Say what isn’t working, and since when.
pharm|You’re a customer who isn’t feeling well.|Pick a problem, such as a cough or an upset stomach, and say when it started.
hospital|You fell on the BTS stairs and your arm hurts.|Say you don’t have an appointment, then explain that you fell.
bank|You’re a customer who wants to open an account.|Say you’d like to open an account.
gym|You’re thinking of joining the gym.|Say it’s your first time, and what you’d like to improve.
massage|You’re a customer with aches after a long week.|Choose a type of massage, and say where it hurts.
immig|You’re extending your visa, and you’ve brought your documents.|Say yes, and tell the officer what you’ve brought.
mango|You’re the farmer, with mangoes to sell.|Say you have some, and how ripe they are.
bpui|You’re the farmer, buying fertiliser.|Say how many bags you want, and that the price is a bit high.
kwaai|You’re the farmer whose vegetables were eaten.|Say how bad the damage is, and what you’d like Uncle to do.
shop|You’re shopping for the noodle shop.|Say what you need, and how much of each.
soup|You’re a friend tasting the broth.|Say what it tastes like: too rich, burnt or not salty enough.
truck|You’re explaining what happened to the noodle shop’s pickup.|Say when it broke down, and what you saw under it.
back|You’re speaking for Uncle Daeng, who is too sore to talk.|Say what he was lifting, and where it hurts.
plan|You’re helping Grandma set up the temple fair.|Suggest a place for the lanterns, and give a reason.
storm|You’re the farmer next door, with fields of your own to protect.|Say what you think you should both do first.
fair|You’re telling Grandma about everything you did before the fair.|Start with the buffalo and the broken fence.
hbath|You’re at home, and the plumber has just knocked on your bathroom door.|Say hello, then say what’s wrong: a dripping tap, a blocked drain or no hot water.
hkitchen|You’re at home, about to cook dinner with your friend Bee.|Say what’s in the fridge, and suggest something to cook.
hliving|You’re at home, and your friend Dtây has just come in.|Say thank you, tell them how long you’ve lived here, and offer them a drink.
hbed|You’re ill in bed, and your neighbour Auntie Jíab has rung to check on you.|Say you’re not well, then say what’s wrong: a fever, a sore throat or a bad night’s sleep.
hlaundry|You’re at home, and Auntie Dtǐm has come to do your laundry.|Say hello, point out one thing to wash, and one thing not to put in the machine.
hdoor|You’re at home, in building one, on the eighth floor, in room 818. A delivery rider can’t find you.|Tell the rider which building you’re in, then the floor and the room number.`.split('\n').map(r=>{const [id,you,idea]=r.split('|');return [id,{you,idea}]}));
