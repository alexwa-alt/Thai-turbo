# Draft answers for the App Store and Google Play

These are drafts for the **app version** (`./build.sh app`), written from what the code does on 31 December 2026. They aren't legal advice. The person who presses Submit is responsible for the answers, so read each one against the finished app.

**Three things decide several answers, and none of them exists yet:**

1. **Your server.** The answers below assume that it passes requests to Anthropic and *may* keep some of what it receives. That is the cautious answer.
2. **How long your server and Anthropic keep requests.** If neither keeps anything once a reply has been sent, some answers can become lighter. Each place says so.
3. **What Expo adds.** An app wrapper can collect things of its own, such as crash reports. Check every package you add, and change these answers if one collects anything.

Whenever the game starts to save, send or record something new, change this file, `src/74b-privacy.js` (the policy) and `AI_TERMS` in `src/74-safety.js` (so that people are asked again) in the same commit.

## What the app does with data

| What | Where it goes | Where in the code |
|---|---|---|
| Progress, settings, coins, paintings, corrections, own situations, partner's name, mission notes | Stays on the phone, in the web view's own storage | `src/02-saving.js`, `src/67-paint.js`, `src/31-mission.js` |
| What somebody writes in a conversation, in Your own situation and in Tell it again, with the conversation so far | Your server, then Anthropic, after they agree | `service('sample')` in `src/01a-services.js` |
| With those requests: speaking and reading levels, speaking as a man or a woman does, words known, earlier corrections, partner's name in the family story, and notes on earlier chats for the teacher's report | The same | `src/14-conversations.js`, `src/55-own-situation.js`, `src/56-teacher-report.js` |
| In Tales with AI feedback: the story's lines and what speech-to-text wrote as they were read. No sound | Your server, then Anthropic, after they agree | `tlFeedback` in `src/79-tale-reading.js` |
| A Thai sentence from the game, when a tapped word has no meaning stored | The same | `lookUp` in `src/07-home-and-visits.js` |
| A sentence written in a Grammar Quest, when it isn’t one the game knows | The same | `src/58-grammar-quests.js` |
| A report about a reply: the AI's words, a reason, a note | Your server, only when Send is pressed. Until there is somewhere to send it, it can only be copied | `sendReport` in `src/01a-services.js` |
| A fault report from Something’s wrong: version, place, last buttons tapped, screen size, device type, recent errors, a note | Your server, only when Send is pressed. Until there is somewhere to send it, it can only be copied | `wrongOpen` in `src/74-safety.js` |
| Recent errors | Stays on the phone unless sent in a fault report | `game/index.html` |
| Sound from the microphone, for See your tones and Hear yourself | Never leaves the phone and is never saved | `src/23b-pitch.js`, `src/61c-hear-yourself.js` |
| Thai lines read aloud | The phone's own voice. Its maker may use the internet for that | `src/05-voices.js` |
| Internet address (IP address) | Your server sees it, as any server does | |

Not in the app: accounts, sign-in, payments, adverts, analytics (counting what people do), tracking, location, contacts, photos, notifications, links to other websites, and anything shared between players.

## Apple: App Privacy

Apple counts something as **collected** when it leaves the phone in a way that lets you or your partners read it for longer than it takes to answer the request ([Apple's definitions](https://developer.apple.com/support/app-privacy-on-the-app-store)).

**Do you or your third-party partners collect data from this app?** Yes.

| Data type | Collected | Purpose | Linked to the person | Used for tracking |
|---|---|---|---|---|
| **Other User Content**: what people write to the AI, and reports | Yes | App Functionality | No, if your server keeps no accounts, device numbers or internet addresses beside it. **If it keeps any of those, answer Yes** | No |
| **Name**: the partner's name | Only a first name typed for a story, and it's somebody else's. Covered by Other User Content. If you'd rather be cautious, declare Name as well | App Functionality | As above | No |
| **Audio Data** | No. It never leaves the phone | | | |
| **Gameplay Content** | No. Progress stays on the phone. Words known and levels go with a request to the AI, which Other User Content covers | | | |
| **Customer Support** | No, unless people write to you from inside the app | | | |
| **Sensitive Info, Health** | Not asked for. Somebody could write about their health in Your own situation. Apple's type for free text is Other User Content, and the app asks people to leave private details out | | | |
| **Crash or other diagnostic data** | Only in a fault report somebody chooses to send. Declare **Other Diagnostic Data** once reports can be sent | App Functionality | As above | No |
| **Identifiers, Usage Data, Location, Contacts, Purchases, Browsing or Search History** | No. **Check what Expo adds, and what your server writes in its logs** | | | |

- **Can it become "Data Not Collected"?** Only if neither your server nor Anthropic keeps requests after answering, and reports aren't stored either. Get Anthropic's terms in writing first.
- **Optional disclosure** doesn't fit the conversations, because they are a main part of the app.
- **Tracking:** No. The app needs no App Tracking Transparency question.
- **Privacy policy link:** required. Host `build/privacy-policy.html`, and give that address.
- **Sharing with AI companies:** review guideline 5.1.2(i) asks for clear disclosure and explicit permission before personal data goes to third-party AI. The app asks before the first request and names Anthropic. Say so in the review notes, and say where: start any conversation at speaking level 3 or above.
- **Microphone wording** for the permission question, which the wrapper must supply: “Yak Rian uses the microphone to draw the tune of your voice and to play back lines you’ve just said. The sound stays on your phone.”

## Apple: age rating

The final rating should be **18+**, to match the question the app asks at the start. If the answers below give a lower rating, look for the option to set a higher one, and choose 18+.

The questions change. Apple added social media in July 2026, and shared location and dating in November 2026, which every app has to answer [by 12 January 2027](https://developer.apple.com/news/?id=yxkh08us). The topics below come from [Apple's reference page](https://developer.apple.com/help/app-store-connect/reference/age-ratings). The questionnaire itself is only visible inside App Store Connect, so its exact words weren't checked.

| Topic | Draft answer | Why |
|---|---|---|
| Parental Controls | No | |
| Age Assurance | No, unless the wrapper adds Apple's age check | People only say how old they are. Nothing proves it |
| Unrestricted Web Access | No | No browser, no outside links |
| User-Generated Content | No | Nothing somebody writes is shown to anyone else |
| Social Media | No | |
| Messaging and Chat | No between people. **If the form asks about AI chat, Yes** | Conversations are with AI characters |
| Shared Location | No | |
| Advertising | No | |
| Dating and Relationships | No | One story is about meeting a partner's family. There is no dating, and no romantic companion. An AI companion that holds romantic or sexual conversations would need Yes |
| Profanity or Crude Humour | None written. Infrequent, to allow for AI replies | AI replies can't be checked beforehand |
| Horror or Fear | None | |
| Alcohol, Tobacco or Drugs | Infrequent | A character asks for a beer, and there are no-smoking signs |
| Medical or Treatment Information | Infrequent | Phrases for the clinic and the pharmacy. No medical advice is written into the game |
| Health or Wellness Topics | Infrequent | Massage shop, gym, feeling ill |
| Mature or Suggestive Themes | None written. Infrequent, to allow for AI replies | |
| Sexual Content, Nudity | None | |
| Violence of any kind, Weapons | None | |
| Gambling, Simulated Gambling, Contests, Loot Boxes | None | One character sells lottery tickets. Nobody can play. Coins are earned by practising and can't be bought |
| Made for Kids | No | |

## Google Play: Data safety

The names of the types come from [Google's own page](https://support.google.com/googleplay/android-developer/answer/10787469), read on 31 December 2026.

Google has no need of an answer for anything that never leaves the phone. **Something sent off the phone and kept only in memory while it's being answered must still go in the form**, though it isn't then shown to people on the app's page. A company that handles data only on your behalf, a *service provider*, doesn't count as sharing.

| Question | Draft answer |
|---|---|
| Does your app collect or share any of the required user data types? | Yes |
| Is all of the user data collected by your app encrypted in transit? | Yes, **once your server accepts only HTTPS** |
| Can people create an account? | No |
| Do you provide a way for people to ask for their data to be deleted? | Yes: Delete my data in the Menu for the phone, and your contact address for the server. **Only answer Yes if you can really find and delete it.** With no accounts, that may be hard. Google also accepts Yes if everything collected is deleted automatically within 90 days, which would be simpler here |

| Data type | Collected | Shared | Kept only while answering | Needed or optional | Purpose |
|---|---|---|---|---|---|
| **Messages: Other in-app messages** (conversations with the characters: Google's example is “chat content”) | Yes | No, if Anthropic works only on your instructions as a service provider. **Check your agreement.** Otherwise Yes | No, unless neither your server nor Anthropic keeps anything | Optional: the app works without agreeing to AI | App functionality |
| **App activity: Other user-generated content** (own situations, Tell it again, notes, and reports) | Yes | As above | As above | Optional | App functionality |
| **App activity: Other actions** (levels, words known and earlier corrections, which go with a request. Google's examples include gameplay) | Yes, to be cautious | As above | As above | Optional | App functionality |
| **Personal info: Name** (the partner's first name, if typed) | Yes, to be cautious | As above | As above | Optional | App functionality |
| **Audio: Voice or sound recordings** | No. It never leaves the phone | | | | |
| **App info and performance, Device or other IDs, Location, Financial info, Health, Emails, SMS, Photos, Files, Contacts, Web browsing** | No. **Check what Expo adds** | | | | |

## Google Play: content rating (IARC) and audience

IARC is the shared questionnaire that gives an app its age ratings in each country. Its exact questions are only visible in Play Console and weren't checked.

| Topic | Draft answer |
|---|---|
| Category | Reference, news or educational. If the form would rather have it as a game, choose Game. The answers stay the same |
| Violence, fear, blood | No |
| Sex or nudity | No |
| Bad language | None written. Mention AI replies if there is room to |
| Drugs, alcohol, tobacco | Mentioned, not encouraged: one request for a beer, no-smoking signs, and the pharmacy |
| Gambling, or paying for chance | No |
| Can people talk to or share content with each other? | No |
| Does the app make content with AI? | Yes, if it's asked: conversations, corrections and scenes |
| Shares location with others | No |
| Buying digital goods | No |
| Lets people browse the whole web | No |

- **Target audience:** 18 and over only. If Play offers to keep people under 18 from installing it, turn that on.
- **Adverts:** No.
- **Health apps:** not one. It teaches phrases for a clinic, and gives no advice.
- **AI-generated content:** Google's policy says that apps like this one “must contain in-app user reporting or flagging features that allow users to report or flag offensive content to developers without needing to exit the app” ([AI-Generated Content](https://support.google.com/googleplay/android-developer/answer/13985936)). It also asks developers to use those reports to improve their filtering. The buttons are there, but **a report must really be sent somewhere before you submit.** At present it can only be copied.

## What a reviewer may still ask about

- **Filtering.** Apple's guideline 1.2 lists what apps that create content with AI need: a way to filter objectionable material, a way to report it, and published contact details. Reporting and a place for your contact details are built. **There is no filter of our own.** The game relies on Claude's own limits and on instructions that keep it to everyday life. Your server is the place to add one.
- **The age question** is a question, not proof. Somebody who says they're under 18 is stopped for a day on that phone, then asked again, in case of a slip or a shared phone. Nothing else about them is kept.
- **Limits on use.** Your server should limit how many requests each phone can make, or a stranger could run up your bill.
