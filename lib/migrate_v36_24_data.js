// Data for migrate_v36_24.js. Sources checked 15 Dec 2026.
// 1. Rivolt Games: rivolt.games (catalogue no longer marked preorder), rivolt.games/policies/shipping-policy (ships within India).
// 2. Ogel: Phalgun Polepalli's public LinkedIn post (Mozaic Games) and a BLR Airport "BLR Pulse" post of 26 Nov 2026.
//    No official Ogel website or Instagram found (ogel.in only shows "Launching Soon" and is not linked).
// 3. Tabletop Tour and Board Game Company: boardgamecompany.in and its calendar.
//    Saturday Board Game Brunch: district.in and allevents.in. The Fun Boardgames: its meetup.com group and event pages.
// 4. Publishers: each studio's own website or Instagram (see sources on each row).
// 5. Unbored Nights: Christmas Edition: rbgc.info/events/30 (Sat 26 Dec 2026, 7:30 PM to 12:00 AM, RBGC HQ).
// 6. Privacy: street addresses and a phone number removed from four store blurbs and the GAMX timing line.
// PREVIEW ONLY. Do not apply on production until Mayank approves in chat.
// No prices, no phones, no street addresses, no em or en dashes.

export const INSERTS = [
  {
    "section": "stores",
    "slug": "rivolt-games",
    "fields": {
      "name": "Rivolt Games",
      "kind": "Online store",
      "city": "Gurugram",
      "url": "https://rivolt.games/",
      "blurb": "Gurugram online board game store with international hobby titles such as Agricola, Keyflower, Dune: Imperium and Wingspan expansions, plus family and party games. Orders are open and it ships across India.",
      "tags": [
        "store"
      ],
      "sources": [
        "rivolt.games",
        "rivolt.games/policies/shipping-policy",
        "indiacos.com GST record: Rivolt Games, Gurugram"
      ]
    }
  },
  {
    "section": "stores",
    "slug": "ogel",
    "fields": {
      "name": "Ogel",
      "kind": "Airport store",
      "city": "Bengaluru (Airport T2)",
      "url": "",
      "tags": [
        "indian"
      ],
      "blurb": "Toy and game store at Bengaluru Airport, in Terminal 2 International Departures, right next to the lounge entrance. It stocks toys and games developed in India, including board games from Mozaic Games. You can only reach it when flying out on an international flight.",
      "links": [
        [
          "Post about Ogel by Mozaic Games co-founder Phalgun Polepalli",
          "https://www.linkedin.com/posts/phalgun_ogel-mozaicgames-indianboardgames-activity-7538270957824815104-9GKN"
        ],
        [
          "Mozaic Games",
          "/publishers-and-makers/mozaic-games"
        ]
      ],
      "sources": [
        "linkedin.com/posts/phalgun_ogel-mozaicgames-indianboardgames-activity-7538270957824815104-9GKN (Phalgun Polepalli, Mozaic Games)",
        "BLR Airport BLR Pulse post, 26 Nov 2026: Ogel, International Departures, Terminal 2"
      ]
    }
  },
  {
    "section": "events",
    "slug": "tabletop-tour-20-dec-2026",
    "fields": {
      "name": "Tabletop Tour",
      "kind": "Tournament",
      "city": "Bengaluru",
      "region": "India",
      "url": "https://boardgamecompany.in/calendar/",
      "venue": "Zolives, Brookefield",
      "when": "20 Dec 2026, 1 PM",
      "start_date": "2026-12-20",
      "end_date": "2026-12-20",
      "date_status": "announced",
      "next": "",
      "tags": [
        "tournament",
        "meetup"
      ],
      "blurb": "A quarterly board game tournament run by Board Game Company in Bengaluru. Everyone plays five games, Trio, For Sale, Splendor, Faraway and Dominion, and the winners get giveaways. This edition is at Zolives in Brookefield. Register on the Board Game Company calendar.",
      "links": [
        [
          "Board Game Company calendar",
          "https://boardgamecompany.in/calendar/"
        ]
      ],
      "sources": [
        "boardgamecompany.in/calendar/",
        "instagram.com/boardgamecompany"
      ]
    }
  },
  {
    "section": "communities",
    "slug": "board-game-company",
    "fields": {
      "name": "Board Game Company",
      "kind": "Meetup",
      "city": "Bengaluru",
      "url": "https://boardgamecompany.in/",
      "join": "Register for a session on the website",
      "tags": [
        "players"
      ],
      "blurb": "Bengaluru tabletop community that hosts board game sessions every weekend at eateries across the city, including Indiranagar, Koramangala and HSR. Beginners are welcome. It also runs Tabletop Tour, a quarterly tournament.",
      "links": [
        [
          "Instagram",
          "https://www.instagram.com/boardgamecompany/"
        ]
      ],
      "sources": [
        "boardgamecompany.in",
        "boardgamecompany.in/calendar/",
        "instagram.com/boardgamecompany"
      ]
    }
  },
  {
    "section": "events",
    "slug": "saturday-board-game-brunch-19-dec-2026",
    "fields": {
      "name": "Saturday Board Game Brunch",
      "kind": "Game night",
      "city": "Pune",
      "region": "India",
      "url": "https://www.district.in/events/saturday-board-game-brunch-dec19-2026-buy-tickets",
      "venue": "Tessori Cafe, Pashan",
      "when": "19 Dec 2026, 11 AM to 2 PM",
      "start_date": "2026-12-19",
      "end_date": "2026-12-19",
      "date_status": "announced",
      "next": "",
      "tags": [
        "meetup"
      ],
      "blurb": "A brunch and board game session hosted by Wednesday Solutions at Tessori Cafe in Pashan, Pune. Players each run a startup in the game and race to reach product-market fit. No experience needed, and it is for adults only. Tickets on District.",
      "links": [],
      "sources": [
        "district.in/events/saturday-board-game-brunch-dec19-2026-buy-tickets",
        "allevents.in/pune/saturday-board-game-brunch/3900031121024143",
        "tessori.in/contact"
      ]
    }
  },
  {
    "section": "communities",
    "slug": "the-fun-boardgames",
    "fields": {
      "name": "The Fun Boardgames",
      "kind": "Meetup",
      "city": "Bengaluru (Koramangala)",
      "url": "https://www.meetup.com/the-fun-boardgames/",
      "join": "Meetup.com",
      "tags": [
        "players"
      ],
      "blurb": "Beginner-friendly and introvert-friendly board game meetups in Bengaluru, held on weekends with gamemasters who teach the rules. The Saturday meetup is at Buddiezz Cafe in Koramangala and repeats weekly. Mostly light to medium games such as Splendor, Ticket to Ride, Codenames and Azul. For ages 18 and above.",
      "links": [
        [
          "Buddiezz Cafe",
          "https://wishiknewbgd.com/community/cafes/buddiezz-cafe"
        ],
        [
          "Instagram",
          "https://www.instagram.com/thefunboardgames/"
        ]
      ],
      "sources": [
        "meetup.com/the-fun-boardgames",
        "meetup.com/the-fun-boardgames/events/317627324"
      ]
    }
  },
  {
    "section": "india_orgs",
    "slug": "department-of-lore",
    "fields": {
      "url": "https://www.trialsofmaya.com/",
      "city": "India",
      "kind": "Studio",
      "name": "Department of Lore",
      "tags": [
        "publisher"
      ],
      "blurb": "Studio behind Trials of Maya, an expandable card-driven arena combat game designed by Zain Memon and set in the Maya narrative universe. The game was funded on Gamefound in September 2026 and demoed at SPIEL Essen.",
      "sources": [
        "trialsofmaya.com",
        "gamefound.com/en/projects/zainmemon/trialsofmaya",
        "instagram.com/trialsofmaya"
      ],
      "links": [
        [
          "Instagram",
          "https://www.instagram.com/trialsofmaya/"
        ]
      ]
    }
  },
  {
    "section": "india_orgs",
    "slug": "bluencore-games",
    "fields": {
      "url": "https://bluencore.com/",
      "city": "India",
      "kind": "Publisher",
      "name": "Bluencore Games",
      "tags": [
        "publisher"
      ],
      "blurb": "Indie studio founded by Shelly Sinha, making board games for families and adults. Titles include Biomes of Nilgiris, a conservation game set in the Nilgiri biosphere, War of Atraxia and Malagasy. It has run its own Kickstarter campaigns.",
      "sources": [
        "bluencore.com",
        "bluencore.com/pages/about-us",
        "instagram.com/blu.encore"
      ],
      "links": [
        [
          "Instagram",
          "https://www.instagram.com/blu.encore/"
        ]
      ]
    }
  },
  {
    "section": "india_orgs",
    "slug": "nightingame",
    "fields": {
      "url": "https://www.nightingame.com/",
      "city": "Bengaluru",
      "kind": "Publisher",
      "name": "Nightingame",
      "tags": [
        "publisher"
      ],
      "blurb": "Bengaluru studio that designs and publishes card and board games made in India, including True Wizard, Sangram, Shortcut Longcut and Chappal vs Cockroach. True Wizard won a MeepleCon award for Best Party Game.",
      "sources": [
        "nightingame.com",
        "nightingame.com/about-us",
        "instagram.com/nightingame"
      ],
      "links": [
        [
          "Instagram",
          "https://www.instagram.com/nightingame/"
        ]
      ]
    }
  },
  {
    "section": "india_orgs",
    "slug": "undertree-games",
    "fields": {
      "url": "https://www.undertreegames.com/",
      "city": "Hyderabad",
      "kind": "Publisher",
      "name": "Undertree Games",
      "tags": [
        "publisher"
      ],
      "blurb": "Hyderabad independent tabletop publisher and design studio. It crowdfunded the family card game Mad Match-Up on Kickstarter, and its strategy game Amrtaka, inspired by Indian mythology, is heading to Gamefound. Last Exit and Grumpy Granny are in playtesting.",
      "sources": [
        "undertreegames.com",
        "kickstarter.com/projects/undertreegames/mad-match-up-the-card-game",
        "gamefound.com/en/projects/undertreegames-llc/amrtaka-the-battle-for-immortality",
        "instagram.com/undertreegames"
      ],
      "links": [
        [
          "Instagram",
          "https://www.instagram.com/undertreegames/"
        ]
      ]
    }
  },
  {
    "section": "india_orgs",
    "slug": "the-little-red-box",
    "fields": {
      "url": "https://thelittleredbox.co.in/",
      "city": "India",
      "kind": "Publisher",
      "name": "The Little Red Box",
      "tags": [
        "publisher"
      ],
      "blurb": "Small Indian company, also known as The Conductor Gaming Company, started in 2024. It makes its own card games, including This Is Ridiculous!!! and its expansions, Oh My Word! and This Is Diticulous!!!.",
      "sources": [
        "thelittleredbox.co.in",
        "thelittleredbox.co.in/pages/who-we-are",
        "instagram.com/therealconductor"
      ],
      "links": [
        [
          "Instagram",
          "https://www.instagram.com/therealconductor/"
        ]
      ]
    }
  },
  {
    "section": "india_orgs",
    "slug": "4ever-games",
    "fields": {
      "url": "https://4ever.games/",
      "city": "Hyderabad",
      "kind": "Publisher",
      "name": "4Ever Games",
      "tags": [
        "publisher"
      ],
      "blurb": "Hyderabad board game publisher behind the card games What's That Movie? and Carnival Chaos. It also runs board game meetups in Hyderabad.",
      "sources": [
        "4ever.games",
        "instagram.com/fourever.games"
      ],
      "links": [
        [
          "Instagram",
          "https://www.instagram.com/fourever.games/"
        ]
      ]
    }
  },
  {
    "section": "india_orgs",
    "slug": "playable-games",
    "fields": {
      "url": "https://playablegames.in/",
      "city": "India",
      "kind": "Publisher",
      "name": "Playable Games",
      "tags": [
        "publisher"
      ],
      "blurb": "Indian maker of party and social deduction card games, including Bale, a fabric trading card game, and Tunga vs Thieves, a bluffing game set in Tunga village. Tunga vs Thieves can also be played online.",
      "sources": [
        "playablegames.in",
        "playablegames.in/product/bale-card-game",
        "instagram.com/playablegames.in"
      ],
      "links": [
        [
          "Instagram",
          "https://www.instagram.com/playablegames.in/"
        ]
      ]
    }
  },
  {
    "section": "india_orgs",
    "slug": "polymathing-studios",
    "fields": {
      "url": "https://polymathingstudios.com/",
      "city": "India",
      "kind": "Studio",
      "name": "Polymathing Studios",
      "tags": [
        "publisher"
      ],
      "blurb": "Independent board game studio from India, run by Abhishek Verma. Its first game is Encircle, a social strategy game of escape, capture and betrayal on a round board. Its next game, Overdot, is announced as coming soon.",
      "sources": [
        "polymathingstudios.com",
        "boardgames.in/publishers/polymathing-studios"
      ]
    }
  },
  {
    "section": "india_orgs",
    "slug": "tacit-games",
    "fields": {
      "url": "https://www.tacitgames.in/",
      "city": "Bengaluru",
      "kind": "Publisher",
      "name": "Tacit Games",
      "tags": [
        "publisher"
      ],
      "blurb": "Bengaluru designers and publishers of board games and puzzles built on Indian stories, culture and history, including the tile strategy game Hampi and the Sun Jewel.",
      "sources": [
        "tacitgames.in",
        "instagram.com/tacitgames"
      ],
      "links": [
        [
          "Instagram",
          "https://www.instagram.com/tacitgames/"
        ]
      ]
    }
  },
  {
    "section": "india_orgs",
    "slug": "esa-play",
    "fields": {
      "url": "https://esaplay.com/",
      "city": "Chennai",
      "kind": "Publisher",
      "name": "ESA Play",
      "tags": [
        "publisher"
      ],
      "blurb": "Chennai publisher of card games rooted in Indian stories. LOKAM is a deck of legendary heroes and villains for familiar card games, and ANTARMUKHA is a conversation card game inspired by yogic self-inquiry. It playtested at TTOX in December 2026.",
      "sources": [
        "esaplay.com",
        "esaplay.com/product/lokam",
        "esaplay.com/product/antarmukha",
        "instagram.com/esaplayentertainment"
      ],
      "links": [
        [
          "Instagram",
          "https://www.instagram.com/esaplayentertainment/"
        ]
      ]
    }
  },
  {
    "section": "india_orgs",
    "slug": "floating-rock-games",
    "fields": {
      "url": "https://www.floatingrockgames.com/",
      "city": "India",
      "kind": "Studio",
      "name": "Floating Rock Games",
      "tags": [
        "publisher"
      ],
      "blurb": "Indian tabletop studio behind A World Above the Cloud, an exploration and conservation board game inspired by Ladakh that can be played cooperatively, competitively or solo.",
      "sources": [
        "floatingrockgames.com",
        "floatingrockgames.com/product-page/a-world-above-the-cloud"
      ]
    }
  },
  {
    "section": "india_orgs",
    "slug": "effe-studios",
    "fields": {
      "url": "https://www.effestudios.com/",
      "city": "Ahmedabad",
      "kind": "Studio",
      "name": "EFFE Studios",
      "tags": [
        "publisher"
      ],
      "blurb": "Ahmedabad indie board game studio. It launched its first board game, Far Islands, in 2023, and lists The Wolf Pack, an auction game, and Liar Chef Royal Contest.",
      "sources": [
        "effestudios.com",
        "effestudios.com/product-page/the-wolf-pack",
        "instagram.com/effestudios"
      ]
    }
  },
  {
    "section": "india_orgs",
    "slug": "jaipuria-associates",
    "fields": {
      "url": "https://www.instagram.com/tailspinwordgame/",
      "city": "India",
      "kind": "Publisher",
      "name": "Jaipuria Associates",
      "tags": [
        "publisher"
      ],
      "blurb": "Publisher of Tailspin, an Indian word building game created by Nidhi Jaipuria, where players add words to a growing word spiral and play action cards to change the score.",
      "sources": [
        "instagram.com/tailspinwordgame",
        "owlsonboard.com/products/tailspin"
      ]
    }
  },
  {
    "section": "india_orgs",
    "slug": "startup-high",
    "fields": {
      "url": "https://startuphigh.in/",
      "city": "India",
      "kind": "Publisher",
      "name": "Startup High",
      "tags": [
        "publisher"
      ],
      "blurb": "Maker of Startup High 2.0, a strategy board game about the challenges of being a startup founder, along with other entrepreneurship games such as Elevator Pitch, Entrepreneur Express and Idea Factory.",
      "sources": [
        "startuphigh.in",
        "startuphigh.in/collections/all"
      ]
    }
  },
  {
    "section": "india_orgs",
    "slug": "unbox-hq",
    "fields": {
      "url": "https://www.unboxhq.in/",
      "city": "India",
      "kind": "Studio",
      "name": "Unbox HQ",
      "tags": [
        "publisher"
      ],
      "blurb": "Independent board game studio run by Mohit Balachandran and Deepika Mittal. It publishes the card game Osensei and Chilli Cheese Toast, quick-to-learn games made for play nights with friends.",
      "sources": [
        "unboxhq.in"
      ]
    }
  }
];

export const PATCHES = [
  {
    "section": "events",
    "slug": "unbored-nights-christmas-edition",
    "set": {
      "kind": "Game night",
      "region": "India",
      "tags": [
        "meetup"
      ],
      "when": "Sat 26 Dec 2026, 7:30 PM to midnight",
      "venue": "RBGC HQ, Rajkot",
      "start_date": "2026-12-26",
      "end_date": "2026-12-26",
      "date_status": "announced",
      "blurb": "A Christmas game night run by Rajkot Board Games Club at RBGC HQ in Rajkot, from 7:30 PM to midnight. Sign up on the event page.",
      "links": [
        [
          "Event page",
          "https://rbgc.info/events/30"
        ],
        [
          "Rajkot Board Games Club",
          "/groups/rajkot-board-games-club"
        ]
      ],
      "sources": [
        "rbgc.info/events/30"
      ]
    },
    "expect": {
      "kind": "",
      "region": "",
      "tags": [],
      "when": "",
      "venue": "",
      "start_date": "",
      "end_date": "",
      "date_status": "",
      "blurb": "",
      "links": [
        [
          "Website",
          "https://rbgc.info/events/30"
        ]
      ],
      "sources": []
    }
  },
  {
    "section": "events",
    "slug": "gamx",
    "set": {
      "when": "Two or three editions a year at Yutori Spaces, Bengaluru (latest: 3 Oct 2026)"
    },
    "expect": {
      "when": "Two or three editions a year at Yutori Spaces, Infantry Road (latest: 3 Oct 2026)"
    }
  },
  {
    "section": "stores",
    "slug": "yutori-spaces",
    "set": {
      "blurb": "Flagship board game store in central Bengaluru, from the team behind the Yutori Spaces venue that hosts TTOX Winter. Now open."
    },
    "expect": {
      "blurb": "Flagship board game store at Safina Plaza, Infantry Road, Bengaluru, from the team behind the Yutori Spaces venue that hosts TTOX Winter. Now open."
    }
  },
  {
    "section": "stores",
    "slug": "shpazz-mart",
    "set": {
      "blurb": "Board game and card game shop on Bannerghatta Road, Bengaluru, with an online store. Official hours are Monday to Saturday 9:00 AM to 7:00 PM and Sunday 10:00 AM to 5:00 PM. Board Games India also lists the firm as AMS Industrial Suppliers."
    },
    "expect": {
      "blurb": "Board game and card game shop at Vijayalakshmi Complex, Doddakammanahalli Main Road, Bannerghatta Road, Bengaluru, with an online store. Official hours are Monday to Saturday 9:00 AM to 7:00 PM and Sunday 10:00 AM to 5:00 PM. Business phone +91 91102 02409. Board Games India also lists the firm as AMS Industrial Suppliers."
    }
  },
  {
    "section": "stores",
    "slug": "green-elephant-games",
    "set": {
      "blurb": "Publisher and distributor based in Andheri East, Mumbai. The official site lists Hindi editions of Terraforming Mars, Wingspan and Azul, and distribution of international tabletop games in India."
    },
    "expect": {
      "blurb": "Publisher and distributor. The official site lists Hindi editions of Terraforming Mars, Wingspan and Azul, and distribution of international tabletop games in India. Official contact address is Times Square Building, Andheri East, Mumbai. Board Games India lists a warehouse at Bhumi World Industrial Park, Thane."
    }
  },
  {
    "section": "stores",
    "slug": "the-game-atelier",
    "set": {
      "blurb": "Board game retailer and play space in central Bengaluru. Official Instagram announced it is now open: a space to discover new games, learn as you play, find your people and take home your next favourite. An HBL Games post says Corporate Udaan and Perfect 20 are on the shelf there."
    },
    "expect": {
      "blurb": "Bengaluru board game retailer and play space at Safina Plaza, 1st Floor, Infantry Road. Official Instagram announced it is now open: a space to discover new games, learn as you play, find your people and take home your next favourite. An HBL Games post says Corporate Udaan and Perfect 20 are on the shelf there."
    }
  }
];
