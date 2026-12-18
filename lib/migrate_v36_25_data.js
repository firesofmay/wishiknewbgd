// Data for migrate_v36_25.js. Friday 18 Dec 2026 release.
// 1. TrainWALA (games id 346): the finished 6 Dec TTOX Winter demo line is removed, and the blurb says online playtests can be booked on trainwala.vercel.app (checked 18 Dec 2026).
// 2. Stonemaier box icons (manufacturers, Make your game, kind Article): https://stonemaiergames.com/new-icons-for-game-boxes-human-made-and-language-independent/
// 3. Mozaic Board Game Design Workshop (events id 8): 19th edition dates, 16 and 17 Jan 2027, from mozaicgames.com/products/game-design-workshop.
// 4. WITS (events id 3): venue Yutori Spaces, from ttox.in/pages/wits.
// Unboxed Game Fest is not changed.
// PREVIEW ONLY. Do not apply on production until Mayank approves in chat.
// No prices, no discount codes, no phones, no street addresses, no em or en dashes.

export const INSERTS = [
  {
    "section": "manufacturers",
    "slug": "stonemaier-box-icons",
    "fields": {
      "name": "Stonemaier box icons: Human Made and Language Independent",
      "kind": "Article",
      "city": "Online",
      "moq": "",
      "blurb": "Stonemaier Games shares two free box icons, one for games made by people rather than generative AI and one for language-independent games, with a download link.",
      "url": "https://stonemaiergames.com/new-icons-for-game-boxes-human-made-and-language-independent/",
      "sources": [
        "stonemaiergames.com/new-icons-for-game-boxes-human-made-and-language-independent"
      ]
    }
  }
];

export const PATCHES = [
  {
    "section": "games",
    "slug": "trainwala",
    "set": {
      "blurb": "Players are hawkers at an Indian railway station, stocking up on the platform and selling in train compartments before the train leaves. Items fall into Food, Drink and Timepass. 2 to 6 players, 30 to 90 minutes, ages 14+. Ships across India. Won a Golden Elephant at Game Makers Mela 2026. Cover art by Nehaal Gonsalves. Online playtests can be booked on trainwala.vercel.app."
    },
    "expect": {
      "blurb": "Players are hawkers at an Indian railway station, stocking up on the platform and selling in train compartments before the train leaves. Items fall into Food, Drink and Timepass. 2 to 6 players, 30 to 90 minutes, ages 14+. Ships across India. Won a Golden Elephant at Game Makers Mela 2026. Cover art by Nehaal Gonsalves. Demo at TTOX Winter on Sun 6 Dec at table DL4."
    }
  },
  {
    "section": "events",
    "slug": "mozaic-board-game-design-workshop",
    "set": {
      "url": "https://mozaicgames.com/products/game-design-workshop",
      "next": "19th edition, online, Sat 16 and Sun 17 Jan 2027, 10:30 AM to 4:30 PM",
      "start_date": "2027-01-16",
      "end_date": "2027-01-17",
      "date_status": "announced",
      "blurb": "Two-day workshop for new designers, run by the Mozaic Games founders. The 19th edition is online only, on Saturday 16 and Sunday 17 Jan 2027, 10:30 AM to 4:30 PM, and includes a game jam on day 2. It is open for booking.",
      "sources": [
        "mozaicgames.com/products/game-design-workshop"
      ]
    },
    "expect": {
      "url": "https://mozaicgames.com/",
      "next": "",
      "date_status": "recurring",
      "blurb": "Two-day workshop for new designers, run by the Mozaic Games founders. The 19th edition is online only, on Saturday 16 and Sunday 17 Jan 2027, 10:30 AM to 4:30 PM, and is open for booking. Book at mozaicgames.com/products/game-design-workshop.",
      "sources": [],
      "start_date": null,
      "end_date": null
    }
  },
  {
    "section": "events",
    "slug": "wits-war-of-wits",
    "set": {
      "venue": "Yutori Spaces",
      "next": "6 to 7 Feb 2027, Yutori Spaces",
      "sources": [
        "ttox.in/pages/wits"
      ]
    },
    "expect": {
      "next": "6 to 7 Feb 2027",
      "sources": [],
      "venue": null
    }
  }
];
