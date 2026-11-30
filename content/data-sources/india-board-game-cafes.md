# Board Game Cafes in India

_Compiled 24 Nov 2026 for wishiknewbgd.com. Structured for an AI site builder (Grok)._

## How to use this file (instructions for Grok)

- Each cafe is one `###` section with a fenced YAML block. Every block has the same keys, so you can parse them into a list.
- `id` is a unique, URL-safe slug. Use it for routes such as `/cafes/<id>`.
- `category` is one of: Board game cafe; Board game club / lounge; Cafe with a board game library; Game store with play area; Hybrid (board games + video games / pool / arcade); Puzzle & board game cafe.
- `google_maps_url` opens the exact Google Maps listing (uses the place ID). Use `latitude`/`longitude` for map pins.
- `icon_url` is a logo or favicon where one exists. `hero_image_url` is set only where the cafe's own website publishes a share image. Where either is empty, use a neutral placeholder (for example a dice or meeple illustration) instead of pulling photos from Google or Instagram, since those are copyrighted by the cafe or reviewers.
- `founder_or_owner` notes its source in brackets. Names marked 'per Google reviews' are hosts or owners named by customers and are not verified; show them softly or hide them.
- `hours`, `phone` and `google_rating` come from Google Maps on 24 Nov 2026 and will drift. Treat them as a snapshot.
- Empty values mean not found, not 'none'.
- `status` is optional. Leave it off for an open cafe, or set it to `closed`. Closed cafes stay in this file and on a small 'This cafe has closed' page, but they are hidden from the map, lists, counts, sitemap and city or state pages.

**Total listed: 119 venues** (114 open, 5 closed) across 14 states/UTs, plus 9 cafes-with-games (appendix A), 5 community organisers (appendix B) and names in appendix C. The Board Game Castle was merged into Castle of Games on 26 Nov 2026. Three Chennai cafes were marked closed the same day after a local reader report. On 28 Nov 2026 a Google Maps reconcile added 14 venues and marked Creeda (Mumbai) and Boardroom Cafe (Kalyan Nagar, Bengaluru) closed. On 30 Nov 2026, Gamerheads and Bored.Gamers.In in Kolkata were added from the Board Games India retailers list after a Maps check showed both open.

## Summary table

| # | Name | City | Category | Google rating |
|---|---|---|---|---|
| 1 | [Dice Quest Board Games Club](#dice-quest-board-games-club) | Dhule | Board game club / lounge | 5.0 (50 reviews) |
| 2 | [Mind Games Cafe](#mind-games-cafe) | Dombivli East | Board game cafe | 4.7 (380 reviews) |
| 3 | [Kingdom of Boardgames](#kingdom-of-boardgames) | Kalyan | Board game club / lounge | 4.9 (192 reviews) |
| 4 | [Best Friends Cafe](#best-friends-cafe) | Mira Road East (Mira Bhayandar) | Board game cafe | 4.3 (77 reviews) |
| 5 | [Pair A Dice Cafe](#pair-a-dice-cafe) | Mumbai (Andheri West / Oshiwara) | Board game cafe | 4.2 (1277 reviews) |
| 6 | [The Boardgame Tavern (BGT)](#the-boardgame-tavern-bgt) | Mumbai (Borivali West) | Board game club / lounge | 5.0 (53 reviews) |
| 7 | [Creeda Board Game Cafe](#creeda-board-game-cafe) | Mumbai (Fort / near CST) | Board game cafe | 4.1 (328 reviews) |
| 8 | [Dice Dynasty](#dice-dynasty) | Mumbai (Ghatkopar East) | Board game cafe | 4.5 (312 reviews) |
| 9 | [Ministry of Games, Juhu](#ministry-of-games-juhu) | Mumbai (Juhu) | Hybrid (board games + video games / pool / arcade) | 4.2 (161 reviews) |
| 10 | [Board Game Adda](#board-game-adda) | Mumbai (Mulund West) | Board game club / lounge | 4.8 (56 reviews) |
| 11 | [Table Top Lounge](#table-top-lounge) | Mumbai (Saki Naka) | Board game club / lounge | 5.0 (312 reviews) |
| 12 | [Board n Bistro](#board-n-bistro) | Mumbai (Vikhroli West, near Powai) | Board game cafe | 4.6 (627, per EazyDiner) |
| 13 | [Bombay Board Game Club](#bombay-board-game-club) | Mumbai (Vile Parle West) | Board game club / lounge | 4.7 (491 reviews) |
| 14 | [Gameflix Entertainment (Gameflix Cafe)](#gameflix-entertainment-gameflix-cafe) | Pune (Camp / MG Road) | Board game cafe | 4.8 (275 reviews) |
| 15 | [The 8 Bit Bistro](#the-8-bit-bistro) | Pune (Kondhwa / NIBM Road) | Hybrid (board games + video games / pool / arcade) | 4.8 (27 reviews) |
| 16 | [Comics & Brics Cafe](#comics-brics-cafe) | Pune (Koregaon Park) | Board game cafe | 4.6 (83 reviews) |
| 17 | [The Bored Game Company](#the-bored-game-company) | Pune (Wanowrie) | Game store with play area | 4.5 (185 reviews) |
| 18 | [DICE;d Cafe](#dice-d-cafe) | Thane (Vasant Vihar) | Board game cafe | 4.9 (71 reviews) |
| 19 | [Board 4 Bored (Basavanagudi)](#board-4-bored-basavanagudi) | Bengaluru (Basavanagudi) | Board game cafe | 4.6 (4042 reviews) |
| 20 | [The Boardgame Den](#the-boardgame-den) | Bengaluru (Church Street) | Board game club / lounge | 4.9 (134 reviews) |
| 21 | [Meeple Syrup Cafe](#meeple-syrup-cafe) | Bengaluru (HAL 3rd Stage, near Indiranagar) | Board game cafe | 4.9 (182 reviews) |
| 22 | [KOKO NOOK Cafe](#koko-nook-cafe) | Bengaluru (HSR Layout) | Cafe with a board game library | 4.9 (108 reviews) |
| 23 | [Live The Game](#live-the-game) | Bengaluru (HSR Layout) | Board game cafe | 4.8 (341 reviews) |
| 24 | [Now Boarding Cafe - Terminal 2 (HSR Layout)](#now-boarding-cafe-terminal-2-hsr-layout) | Bengaluru (HSR Layout) | Board game cafe | 4.6 (438 reviews) |
| 25 | [ReRoll Board Games](#reroll-board-games) | Bengaluru (Indiranagar) | Board game club / lounge | 5.0 (2 reviews) |
| 26 | [Roll.Play](#roll-play) | Bengaluru (Indiranagar) | Board game cafe | 4.4 (102 reviews) |
| 27 | [Bangalore Meeples](#bangalore-meeples) | Bengaluru (Jayanagar) | Board game club / lounge | 4.6 (10 reviews) |
| 28 | [Now Boarding Cafe (Jayanagar)](#now-boarding-cafe-jayanagar) | Bengaluru (Jayanagar) | Board game cafe | 4.4 (1864 reviews) |
| 29 | [Boardroom Cafe (Kalyan Nagar)](#boardroom-cafe-kalyan-nagar) | Bengaluru (Kalyan Nagar / HRBR Layout) | Board game cafe | 5.0 (2 reviews) |
| 30 | [Buddiezz Cafe](#buddiezz-cafe) | Bengaluru (Koramangala) | Board game cafe | 4.8 (352 reviews) |
| 31 | [Keyples Klub](#keyples-klub) | Bengaluru (Old Airport Road) | Board game club / lounge | 5.0 (6 reviews) |
| 32 | [Board 4 Bored (RR Nagar)](#board-4-bored-rr-nagar) | Bengaluru (Rajarajeshwari Nagar) | Board game cafe | 4.7 (1241 reviews) |
| 33 | [Board Game Inc](#board-game-inc) | Bengaluru (Sarjapur Road / Kaikondrahalli) | Board game cafe | 4.6 (34 reviews) |
| 34 | [Boardroom Cafe (Whitefield)](#boardroom-cafe-whitefield) | Bengaluru (Whitefield / EPIP) | Board game cafe | 3.3 (7 reviews) |
| 35 | [Humming Board](#humming-board) | Davangere | Board game cafe | 5.0 (83 reviews) |
| 36 | [Bored? (Bored Game Club)](#bored-bored-game-club) | Mangaluru (Kadri) | Hybrid (board games + video games / pool / arcade) | 4.8 (87 reviews) |
| 37 | [House of Games (HOG)](#house-of-games-hog) | Mysuru (Gokulam) | Board game cafe | 4.8 (144 reviews) |
| 38 | [Untangle Mysore](#untangle-mysore) | Mysuru (Vijayanagar) | Puzzle & board game cafe | 4.9 (193 reviews) |
| 39 | [ParaDice - Board Gamer's Haven](#paradice-board-gamer-s-haven) | Hyderabad (Begumpet Metro Station) | Board game cafe | 4.7 (94 reviews) |
| 40 | [The Board Game Cafe](#the-board-game-cafe) | Hyderabad (Himayatnagar) | Hybrid (board games + video games / pool / arcade) | 4.3 (2209 reviews) |
| 41 | [Get On Board Cafe](#get-on-board-cafe) | Hyderabad (Jubilee Hills) | Board game cafe | 4.8 (4028 reviews) |
| 42 | [House of Games (Chennai)](#house-of-games-chennai) | Chennai (Kilpauk) | Board game cafe | closed |
| 43 | [The Board Game Lounge](#the-board-game-lounge) | Chennai (Adyar) | Board game cafe | 4.8 (326 reviews) |
| 44 | [AGH - Antique Gaming House](#agh-antique-gaming-house) | Chennai (Anna Nagar East) | Board game cafe | 5.0 (755 reviews) |
| 45 | [The Board Room (Anna Nagar)](#the-board-room-anna-nagar) | Chennai (Anna Nagar) | Board game cafe | 4.5 (1569 reviews) |
| 46 | [Play Bae Cafe (Besant Nagar)](#play-bae-cafe-besant-nagar) | Chennai (Besant Nagar) | Cafe with a board game library | 4.6 (355 reviews) |
| 47 | [Well Played Board Game Cafe](#well-played-board-game-cafe) | Chennai (Besant Nagar) | Board game cafe | 4.8 (39 reviews) |
| 48 | [Gameistry Entertainment](#gameistry-entertainment) | Chennai (Egmore) | Board game cafe | 4.7 (3599 reviews) |
| 49 | [Castle of Games](#castle-of-games) | Chennai (Ekkatuthangal) | Board game cafe | 5.0 (124 reviews) |
| 50 | [Dices And Drama](#dices-and-drama) | Chennai (Kilpauk) | Board game cafe | 4.7 (622 reviews) |
| 51 | [FunWings](#funwings) | Chennai (Kotturpuram) | Puzzle & board game cafe | 5.0 (24 reviews) |
| 52 | [Boardgame Haven](#boardgame-haven) | Chennai (Madipakkam) | Board game cafe | 4.8 (209 reviews) |
| 53 | [AeroStressBuster](#aerostressbuster) | Chennai (Manapakkam) | Board game club / lounge | 5.0 (9 reviews) |
| 54 | [Meeple Cafe - Board Games & Good Vibes](#meeple-cafe-board-games-good-vibes) | Chennai (Mogappair) | Board game cafe | 4.8 (80 reviews) |
| 55 | [The Board Room (Mylapore)](#the-board-room-mylapore) | Chennai (Mylapore) | Board game cafe | 4.6 (2509 reviews) |
| 56 | [Trickster Boardgames and PS5 Cafe](#trickster-boardgames-and-ps5-cafe) | Chennai (Navalur, OMR) | Hybrid (board games + video games / pool / arcade) | 4.9 (161 reviews) |
| 57 | [The Chamber Of Board Games](#the-chamber-of-board-games) | Chennai (Navalur, Vivira Mall) | Board game cafe | 5.0 (129 reviews) |
| 58 | [Madras Meeples](#madras-meeples) | Chennai (Porur) | Board game cafe | 5.0 (12 reviews) |
| 59 | [Zolives Hobby Shop & Cafe (Chennai)](#zolives-hobby-shop-cafe-chennai) | Chennai (Royapettah) | Game store with play area | 4.9 (15 reviews) |
| 60 | [GameOn Cafe](#gameon-cafe) | Chennai (T. Nagar) | Board game cafe | closed |
| 61 | [Gameopolis](#gameopolis) | Chennai (T. Nagar) | Board game cafe | 4.8 (336 reviews) |
| 62 | [Untangle T Nagar](#untangle-t-nagar) | Chennai (T. Nagar) | Puzzle & board game cafe | 4.9 (552 reviews) |
| 63 | [Untangle Teynampet](#untangle-teynampet) | Chennai (Teynampet) | Puzzle & board game cafe | 4.9 (1582 reviews) |
| 64 | [Play Bae Cafe (Thoraipakkam)](#play-bae-cafe-thoraipakkam) | Chennai (Thoraipakkam) | Cafe with a board game library | 4.6 (1586 reviews) |
| 65 | [Untangle Thoraipakkam](#untangle-thoraipakkam) | Chennai (Thoraipakkam) | Puzzle & board game cafe | 4.9 (515 reviews) |
| 66 | [Gamesync](#gamesync) | Chennai (Velachery) | Board game cafe | 4.9 (479 reviews) |
| 67 | [The Board Room @ PVR INOX (Phoenix Velachery)](#the-board-room-pvr-inox-phoenix-velachery) | Chennai (Velachery) | Board game cafe | closed |
| 68 | [Play Theory - The Entertainment Cafe](#play-theory-the-entertainment-cafe) | Coimbatore (Avinashi Road) | Board game cafe | 4.9 (285 reviews) |
| 69 | [Board Games Hub](#board-games-hub) | Coimbatore (Saibaba Colony) | Board game cafe | 4.9 (471 reviews) |
| 70 | [Coimbatore Boardgame House](#coimbatore-boardgame-house) | Coimbatore (Saravanampatti) | Board game cafe | 4.8 (118 reviews) |
| 71 | [The BoardWay Game Cafe](#the-boardway-game-cafe) | Erode | Board game cafe | 5.0 (24 reviews) |
| 72 | [The Delta Board Game Hub](#the-delta-board-game-hub) | Kumbakonam | Board game club / lounge | n/a |
| 73 | [On Board](#on-board) | Vellore (Gandhi Nagar) | Board game cafe | 4.9 (328 reviews) |
| 74 | [The Board Room Vellore](#the-board-room-vellore) | Vellore (Katpadi, opp. VIT) | Board game cafe | 4.9 (99 reviews) |
| 75 | [Zolives Hobby Shop & Cafe (Vellore)](#zolives-hobby-shop-cafe-vellore) | Vellore (Katpadi, opp. VIT) | Game store with play area | 4.8 (18 reviews) |
| 76 | [Cantos Social House](#cantos-social-house) | Puducherry (Heritage Town) | Board game club / lounge | 4.9 (28 reviews) |
| 77 | [CubeCountry](#cubecountry) | Kochi (Kadavanthra) | Board game cafe | 4.9 (52 reviews) |
| 78 | [Lúdico - The Board Game Café](#l-dico-the-board-game-caf) | Kochi (Kakkanad) | Board game cafe | 4.9 (71 reviews) |
| 79 | [LeSpot Boardgame Cafe](#lespot-boardgame-cafe) | Kochi (Kaloor) | Board game cafe | 4.7 (194 reviews) |
| 80 | [Pakida Board Game Cafe](#pakida-board-game-cafe) | Thiruvananthapuram (Kazhakkoottam, opp. Technopark) | Board game cafe | 4.8 (97 reviews) |
| 81 | [House of Boards](#house-of-boards) | New Delhi (Hudson Lane, GTB Nagar) | Board game cafe | 4.7 (361 reviews) |
| 82 | [Game On Board (Delhi)](#game-on-board-delhi) | New Delhi (Malviya Nagar) | Board game cafe | 4.7 (516 reviews) |
| 83 | [Got Board](#got-board) | New Delhi (Paschim Vihar) | Board game club / lounge | 5.0 (120 reviews) |
| 84 | [Do or Dice](#do-or-dice) | New Delhi (Vasant Vihar) | Board game club / lounge | 5.0 (9 reviews) |
| 85 | [Game On Board (Gurugram)](#game-on-board-gurugram) | Gurugram (Sector 51, Ocus Quantum) | Board game cafe | 4.8 (799 reviews) |
| 86 | [Dice & Fork](#dice-fork) | Gurugram (Sector 65, M3M 65th Avenue) | Board game cafe | 4.7 (221 reviews) |
| 87 | [Pair A Dice - Board Games Cafe (Kolkata)](#pair-a-dice-board-games-cafe-kolkata) | Kolkata (Esplanade / Royd Street) | Board game cafe | 4.5 (922 reviews) |
| 88 | [Mossa - Board Games Cafe](#mossa-board-games-cafe) | Kolkata (Salt Lake Sector 3) | Board game cafe | 4.7 (49 reviews) |
| 89 | [THE BOARDGAMES CAFE](#the-boardgames-cafe) | Ahmedabad (Bhat, near Gandhinagar) | Board game cafe | 4.6 (102 reviews) |
| 90 | [Unlocked Cafe](#unlocked-cafe) | Ahmedabad (Navrangpura) | Cafe with a board game library | 4.2 (4953 reviews) |
| 91 | [One20mins HUB](#one20mins-hub) | Ahmedabad (South Bopal) | Board game cafe | 4.9 (1714 reviews) |
| 92 | [One20mins HUB - SBR](#one20mins-hub-sbr) | Ahmedabad (Thaltej) | Board game cafe | 4.9 (327 reviews) |
| 93 | [One20mins HUB - Nikol](#one20mins-hub-nikol) | Ahmedabad (Nikol) | Board game cafe | 5.0 (85 reviews) |
| 94 | [One20mins Hub - Shyamal](#one20mins-hub-shyamal) | Ahmedabad (Shyamal) | Board game cafe | 4.8 (716 reviews) |
| 95 | [Anand Boardgame Club (ABC)](#anand-boardgame-club-abc) | Anand (Vallabh Vidyanagar) | Board game club / lounge | 5.0 (232 reviews) |
| 96 | [Shudon Board Game Club](#shudon-board-game-club) | Gandhinagar (Sargasan) | Board game club / lounge | 4.9 (350 reviews) |
| 97 | [Geeks' Haveli](#geeks-haveli) | Surat (Athwa) | Board game cafe | 5.0 (11 reviews) |
| 98 | [Meepleton Board Game Cafe](#meepleton-board-game-cafe) | Bhopal (Kolar Road) | Board game cafe | 4.9 (264 reviews) |
| 99 | [Roll n Riddle](#roll-n-riddle) | Indore (MR-4, Mahalaxmi Nagar) | Board game cafe | 4.5 (31 reviews) |
| 100 | [Board And Banter](#board-and-banter) | Dehradun (Banjarawala) | Board game cafe | 4.9 (26 reviews) |
| 101 | [Play & Platter](#play-platter) | Vijayawada (Patamata) | Board game cafe | 5.0 (284 reviews) |
| 102 | [Base Camp Board Gaming Cafe](#base-camp-board-gaming-cafe) | Mumbai (Borivali West) | Board game club / lounge | 5.0 (111 reviews) |
| 103 | [Pages n Play](#pages-n-play-electronic-city) | Bengaluru (Electronic City) | Board game club / lounge | 4.6 (112 reviews) |
| 104 | [Gamerheads](#gamerheads) | Kolkata (Park Circus / Ballygunge) | Board game club / lounge | 5.0 (13 reviews) |
| 105 | [Bored.Gamers.In](#bored-gamers-in) | Kolkata (Esplanade / Bentinck Street) | Board game club / lounge | 5.0 (34 reviews) |

## Maharashtra

<a id="dice-quest-board-games-club"></a>
### Dice Quest Board Games Club

Dhule's board game club with 130+ games, affordable sessions and themed events like Mystery Nights and tournaments.

```yaml
id: "dice-quest-board-games-club"
name: "Dice Quest Board Games Club"
category: "Board game club / lounge"
city: "Dhule"
state: "Maharashtra"
address: "Lane 5/6, Navnath Nagar, Dhule, Maharashtra 424001"
latitude: "20.9037327"
longitude: "74.7790945"
google_place_id: "ChIJe3kzaILF3jsR8-SV0QJZIjw"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Dice%20Quest%20Board%20Games%20Club%2C%20Lane%205/6%2C%20Navnath%20Nagar%2C%20Dhule%2C%20Maharashtra%20424001&query_place_id=ChIJe3kzaILF3jsR8-SV0QJZIjw"
phone: ""
hours: "Daily 11:00 AM-11:00 PM"
google_rating: "5.0 (50 reviews)"
website: ""
instagram: "https://www.instagram.com/dicequestdhule"
icon_url: "https://meeple.in/uploads/logos/2917299b-2cfe-4031-9465-6b10b175b90e.png"
hero_image_url: ""
founder_or_owner: ""
blurb: "Dhule's board game club with 130+ games, affordable sessions and themed events like Mystery Nights and tournaments."
notes: ""
```

<a id="mind-games-cafe"></a>
### Mind Games Cafe

Dombivli's pioneer board game cafe, claiming 1000+ games, with tournaments and a strong regulars community.

```yaml
id: "mind-games-cafe"
name: "Mind Games Cafe"
category: "Board game cafe"
city: "Dombivli East"
state: "Maharashtra"
address: "1st Floor, GNP Arcadia Unit 11, opp. Pendharkar College, Dombivli East, Maharashtra 421203"
latitude: "19.2131144"
longitude: "73.1051668"
google_place_id: "ChIJrWm9V9iV5zsRHMgeWbVXnuw"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Mind%20Games%20Cafe%2C%201st%20Floor%2C%20GNP%20Arcadia%20Unit%2011%2C%20opp.%20Pendharkar%20College%2C%20Dombivli%20East%2C%20Maharashtra%20421203&query_place_id=ChIJrWm9V9iV5zsRHMgeWbVXnuw"
phone: "+91 96536 67298"
hours: "Mon-Fri 11:30 AM-10:00 PM; Sat-Sun 11:30 AM-10:30 PM"
google_rating: "4.7 (380 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "Dombivli's pioneer board game cafe, claiming 1000+ games, with tournaments and a strong regulars community."
notes: "Reported play fee Rs 100-150 per person per hour (Google reviews)."
```

<a id="kingdom-of-boardgames"></a>
### Kingdom of Boardgames

A host-led board game experience with 200+ games, running Blood on the Clocktower nights and hosted sessions for private events.

```yaml
id: "kingdom-of-boardgames"
name: "Kingdom of Boardgames"
category: "Board game club / lounge"
city: "Kalyan"
state: "Maharashtra"
address: "Mohan Altezza, Godrej Hill, Khadakpada, Kalyan, Maharashtra 421301"
latitude: "19.2619511"
longitude: "73.1373577"
google_place_id: "ChIJv9T3xmWX5zsRf936uo57gr4"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Kingdom%20of%20Boardgames%2C%20Mohan%20Altezza%2C%20Godrej%20Hill%2C%20Khadakpada%2C%20Kalyan%2C%20Maharashtra%20421301&query_place_id=ChIJv9T3xmWX5zsRf936uo57gr4"
phone: "+91 89569 92882"
hours: ""
google_rating: "4.9 (192 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: "Renu and Vinay (hosts, per Google reviews)"
blurb: "A host-led board game experience with 200+ games, running Blood on the Clocktower nights and hosted sessions for private events."
notes: ""
```

<a id="best-friends-cafe"></a>
### Best Friends Cafe

A new full cafe plus board game cafe under one roof, opened July 2026, inspired by a cafe the founders visited in Dubai.

```yaml
id: "best-friends-cafe"
name: "Best Friends Cafe"
category: "Board game cafe"
city: "Mira Road East (Mira Bhayandar)"
state: "Maharashtra"
address: "Anant, 1st floor, Ramdev Park Rd, near Claris Hospital, Mira Road East, Mira Bhayandar, Maharashtra 401107"
latitude: "19.2950639"
longitude: "72.8673922"
google_place_id: "ChIJ_1ULTtex5zsRQQ6Mc-HTs5o"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Best%20Friends%20Cafe%2C%20Anant%2C%201st%20floor%2C%20Ramdev%20Park%20Rd%2C%20near%20Claris%20Hospital%2C%20Mira%20Road%20East%2C%20Mira%20Bhayandar%2C%20Maharashtra%20401107&query_place_id=ChIJ_1ULTtex5zsRQQ6Mc-HTs5o"
phone: "+91 98199 99358"
hours: "Daily 10:00 AM-10:00 PM"
google_rating: "4.3 (77 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: "Vishesh and Malika (Markhub24 feature)"
blurb: "A new full cafe plus board game cafe under one roof, opened July 2026, inspired by a cafe the founders visited in Dubai."
notes: ""
```

<a id="pair-a-dice-cafe"></a>
### Pair A Dice Cafe

An all-day cafe in Lokhandwala with a deep shelf of modern and hard-to-find games, low floor seating and staff who teach rules. Regularly named among Mumbai's best board game cafes.

```yaml
id: "pair-a-dice-cafe"
name: "Pair A Dice Cafe"
category: "Board game cafe"
city: "Mumbai (Andheri West / Oshiwara)"
state: "Maharashtra"
address: "Ground Floor, The Spring Fields II, Lokhandwala Complex, Andheri West, Mumbai, Maharashtra 400053"
latitude: "19.1470483"
longitude: "72.8240946"
google_place_id: "ChIJM7Gccj-25zsRSWQY5oKSay8"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Pair%20A%20Dice%20Cafe%2C%20Ground%20Floor%2C%20The%20Spring%20Fields%20II%2C%20Lokhandwala%20Complex%2C%20Andheri%20West%2C%20Mumbai%2C%20Maharashtra%20400053&query_place_id=ChIJM7Gccj-25zsRSWQY5oKSay8"
phone: "+91 70450 40888"
hours: "Daily 12:00 PM-11:30 PM"
google_rating: "4.2 (1277 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "An all-day cafe in Lokhandwala with a deep shelf of modern and hard-to-find games, low floor seating and staff who teach rules. Regularly named among Mumbai's best board game cafes."
notes: "Play fee reported as about Rs 150 per person per hour (Google reviews)."
```

<a id="the-boardgame-tavern-bgt"></a>
### The Boardgame Tavern (BGT)

A tabletop RPG haven known for immersive Dungeons & Dragons campaigns with hand-painted 3D-printed terrain, plus Blood on the Clocktower and board game nights.

```yaml
id: "the-boardgame-tavern-bgt"
name: "The Boardgame Tavern (BGT)"
category: "Board game club / lounge"
city: "Mumbai (Borivali West)"
state: "Maharashtra"
address: "Holy Cross Rd, I C Colony, Borivali West, Mumbai, Maharashtra 400103"
latitude: "19.2498832"
longitude: "72.8484985"
google_place_id: "ChIJPeWboEux5zsRnYPImp4fODo"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=The%20Boardgame%20Tavern%20%28BGT%29%2C%20Holy%20Cross%20Rd%2C%20I%20C%20Colony%2C%20Borivali%20West%2C%20Mumbai%2C%20Maharashtra%20400103&query_place_id=ChIJPeWboEux5zsRnYPImp4fODo"
phone: ""
hours: ""
google_rating: "5.0 (53 reviews)"
website: ""
instagram: "https://www.instagram.com/boardgametavern"
icon_url: ""
hero_image_url: ""
founder_or_owner: "Suneet (DM) and Srushti (per Google reviews)"
blurb: "A tabletop RPG haven known for immersive Dungeons & Dragons campaigns with hand-painted 3D-printed terrain, plus Blood on the Clocktower and board game nights."
notes: "Session-based; check Instagram for schedule."
```

<!-- Added 26 Nov 2026 from its Google Maps listing (place id in the block) and Instagram (base_camp_borivali, base_camp_bg). Hours and rating are a Maps snapshot. -->
<a id="base-camp-board-gaming-cafe"></a>
### Base Camp Board Gaming Cafe

A neighbourhood board gaming cafe in Borivali West from the Base Camp community, with board games, jigsaw puzzles and Dungeons & Dragons, and walk-ins open.

```yaml
id: "base-camp-board-gaming-cafe"
name: "Base Camp Board Gaming Cafe"
category: "Board game club / lounge"
city: "Mumbai (Borivali West)"
state: "Maharashtra"
address: "Shop 1, Leela Cliff Building, Laxman Mhatre Rd, Mandapeshwar, Borivali West, Mumbai, Maharashtra 400103"
latitude: "19.2485127"
longitude: "72.853427"
google_place_id: "ChIJ44FOs16x5zsRjb3E6SOLXiU"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Base%20Camp%20Board%20Gaming%20Cafe%2C%20Shop%201%2C%20Leela%20Cliff%20Building%2C%20Laxman%20Mhatre%20Rd%2C%20Mandapeshwar%2C%20Borivali%20West%2C%20Mumbai%2C%20Maharashtra%20400103&query_place_id=ChIJ44FOs16x5zsRjb3E6SOLXiU"
phone: "+91 98920 20119"
hours: "Daily 12:00 PM-12:00 AM"
google_rating: "5.0 (111 reviews)"
website: ""
instagram: "https://www.instagram.com/base_camp_borivali"
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A neighbourhood board gaming cafe in Borivali West from the Base Camp community, with board games, jigsaw puzzles and Dungeons & Dragons, and walk-ins open."
notes: ""
```

<a id="creeda-board-game-cafe"></a>
### Creeda Board Game Cafe

Billed as Mumbai's first board game cafe, Creeda sits under New Excelsior cinema in South Mumbai with a 450+ game library and staff who help you pick and learn games.

```yaml
id: "creeda-board-game-cafe"
name: "Creeda Board Game Cafe"
category: "Board game cafe"
city: "Mumbai (Fort / near CST)"
state: "Maharashtra"
address: "Ground Floor, New Excelsior Cinema, Wallace St, Azad Maidan, Fort, Mumbai, Maharashtra 400001"
latitude: "18.9373883"
longitude: "72.8332575"
google_place_id: "ChIJ_eAGqd7R5zsRiiWX5jJSlis"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Creeda%20Board%20Game%20Cafe%2C%20Ground%20Floor%2C%20New%20Excelsior%20Cinema%2C%20Wallace%20St%2C%20Azad%20Maidan%2C%20Fort%2C%20Mumbai%2C%20Maharashtra%20400001&query_place_id=ChIJ_eAGqd7R5zsRiiWX5jJSlis"
phone: "+91 98197 79241"
hours: ""
google_rating: "4.1 (328 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "Mumbai's first board game cafe, under New Excelsior cinema in Fort. It has now closed."
status: "closed"
notes: "Editor: marked closed on 28 Nov 2026. Google Maps shows it as permanently closed. Zomato lists it as permanently closed, and the founder's profile gives the end of operations as August 2022."
```

<a id="dice-dynasty"></a>
### Dice Dynasty

Ghatkopar's go-to board game cafe, open till 1 AM, with a large collection for 2-player to big-group play and hosts who teach new games.

```yaml
id: "dice-dynasty"
name: "Dice Dynasty"
category: "Board game cafe"
city: "Mumbai (Ghatkopar East)"
state: "Maharashtra"
address: "90 Feet Rd, opp. Neel Sidhi Jay Bandhu, Sindhu Wadi, Ghatkopar East, Mumbai, Maharashtra 400077"
latitude: "19.0780111"
longitude: "72.9098245"
google_place_id: "ChIJnbMAFgDH5zsR31yHUFhcmCM"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Dice%20Dynasty%2C%2090%20Feet%20Rd%2C%20opp.%20Neel%20Sidhi%20Jay%20Bandhu%2C%20Sindhu%20Wadi%2C%20Ghatkopar%20East%2C%20Mumbai%2C%20Maharashtra%20400077&query_place_id=ChIJnbMAFgDH5zsR31yHUFhcmCM"
phone: "+91 96910 28713"
hours: "Daily 12:00 PM-1:00 AM"
google_rating: "4.5 (312 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: "Hosts named in reviews: Nilay and Henil (unverified as owners)."
blurb: "Ghatkopar's go-to board game cafe, open till 1 AM, with a large collection for 2-player to big-group play and hosts who teach new games."
notes: ""
```

<a id="ministry-of-games-juhu"></a>
### Ministry of Games, Juhu

A basement games room under Love & Latte, Juhu, with hundreds of board games plus a PS4 corner and the cafe's food menu upstairs.

```yaml
id: "ministry-of-games-juhu"
name: "Ministry of Games, Juhu"
category: "Hybrid (board games + video games / pool / arcade)"
city: "Mumbai (Juhu)"
state: "Maharashtra"
address: "Shop 4 & 5, Shiv Sagar, ahead of ISKCON Temple, AB Nair Rd, Juhu, Mumbai, Maharashtra 400049"
latitude: "19.1112079"
longitude: "72.8267544"
google_place_id: "ChIJIyeCyNHJ5zsRLoMGsU6EKPI"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Ministry%20of%20Games%2C%20Juhu%2C%20Shop%204%20%26%205%2C%20Shiv%20Sagar%2C%20ahead%20of%20ISKCON%20Temple%2C%20AB%20Nair%20Rd%2C%20Juhu%2C%20Mumbai%2C%20Maharashtra%20400049&query_place_id=ChIJIyeCyNHJ5zsRLoMGsU6EKPI"
phone: "+91 72089 35964"
hours: "Daily 12:00 PM-12:00 AM"
google_rating: "4.2 (161 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A basement games room under Love & Latte, Juhu, with hundreds of board games plus a PS4 corner and the cafe's food menu upstairs."
notes: "An older Mulund branch still appears on Google Maps, but reviews say it no longer exists."
```

<a id="board-game-adda"></a>
### Board Game Adda

A small, enthusiast-run board game space in Mulund with a big collection of games you won't find in shops.

```yaml
id: "board-game-adda"
name: "Board Game Adda"
category: "Board game club / lounge"
city: "Mumbai (Mulund West)"
state: "Maharashtra"
address: "Asha Nagar, Mulund West, Mumbai, Maharashtra 400080"
latitude: "19.1665659"
longitude: "72.9438138"
google_place_id: "ChIJgfTd0Vi45zsRZnn33c6PF-0"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Board%20Game%20Adda%2C%20Asha%20Nagar%2C%20Mulund%20West%2C%20Mumbai%2C%20Maharashtra%20400080&query_place_id=ChIJgfTd0Vi45zsRZnn33c6PF-0"
phone: "+91 86551 61865"
hours: ""
google_rating: "4.8 (56 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: "Kushal (owner, per Google reviews)"
blurb: "A small, enthusiast-run board game space in Mulund with a big collection of games you won't find in shops."
notes: ""
```

<a id="table-top-lounge"></a>
### Table Top Lounge

A friendly lounge on Saki Vihar Road with a good modern collection (Azul, Jaipur, Splendor and more), patient owners who teach, and a membership option.

```yaml
id: "table-top-lounge"
name: "Table Top Lounge"
category: "Board game club / lounge"
city: "Mumbai (Saki Naka)"
state: "Maharashtra"
address: "Unit 1101, 72 Corp, Saki Vihar Rd, above Paras Digital, Saki Naka, Mumbai, Maharashtra 400072"
latitude: "19.1047761"
longitude: "72.8874077"
google_place_id: "ChIJO5ptPgDJ5zsRYmUdLao_pBw"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Table%20Top%20Lounge%2C%20Unit%201101%2C%2072%20Corp%2C%20Saki%20Vihar%20Rd%2C%20above%20Paras%20Digital%2C%20Saki%20Naka%2C%20Mumbai%2C%20Maharashtra%20400072&query_place_id=ChIJO5ptPgDJ5zsRYmUdLao_pBw"
phone: "+91 92849 08426"
hours: "Wed-Sun 2:00 PM-12:00 AM; Mon-Tue closed"
google_rating: "5.0 (312 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A friendly lounge on Saki Vihar Road with a good modern collection (Azul, Jaipur, Splendor and more), patient owners who teach, and a membership option."
notes: ""
```

<a id="board-n-bistro"></a>
### Board n Bistro

A board game cafe and bistro in Godrej Hillside Colony where game hours are charged separately and some food spends unlock free game time.

```yaml
id: "board-n-bistro"
name: "Board n Bistro"
category: "Board game cafe"
city: "Mumbai (Vikhroli West, near Powai)"
state: "Maharashtra"
address: "Shop 6, Mayfair Symphony Spring, Park Site Rd, Godrej Hillside Colony, Vikhroli West, Mumbai"
latitude: ""
longitude: ""
google_place_id: ""
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Board%20n%20Bistro%2C%20Shop%206%2C%20Mayfair%20Symphony%20Spring%2C%20Park%20Site%20Rd%2C%20Godrej%20Hillside%20Colony%2C%20Vikhroli%20West%2C%20Mumbai"
phone: ""
hours: ""
google_rating: "4.6 (627, per EazyDiner)"
website: ""
instagram: "https://www.instagram.com/boardnbistro"
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A board game cafe and bistro in Godrej Hillside Colony where game hours are charged separately and some food spends unlock free game time."
notes: "Not returned by Google Places lookup; address from EazyDiner. Verify before publishing."
```

<a id="bombay-board-game-club"></a>
### Bombay Board Game Club

A cosy board game club set up by Mumbai games company Chai & Games, with 250+ games, complimentary tea and a special focus on Indian-designed games. Volunteers teach every game.

```yaml
id: "bombay-board-game-club"
name: "Bombay Board Game Club"
category: "Board game club / lounge"
city: "Mumbai (Vile Parle West)"
state: "Maharashtra"
address: "206, Man Excellenza, SV Road, Irla, Vile Parle West, Mumbai, Maharashtra 400056"
latitude: "19.0972333"
longitude: "72.8398285"
google_place_id: "ChIJCVyRKMbJ5zsRTwHNmt1LCYQ"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Bombay%20Board%20Game%20Club%2C%20206%2C%20Man%20Excellenza%2C%20SV%20Road%2C%20Irla%2C%20Vile%20Parle%20West%2C%20Mumbai%2C%20Maharashtra%20400056&query_place_id=ChIJCVyRKMbJ5zsRTwHNmt1LCYQ"
phone: "+91 98200 02546"
hours: ""
google_rating: "4.7 (491 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: "Ronak Chitalia and Neerav Rukhana (Deccan Chronicle). Note: Homegrown describes the Chai & Games cafe as owned by a group of women, so confirm before publishing."
blurb: "A cosy board game club set up by Mumbai games company Chai & Games, with 250+ games, complimentary tea and a special focus on Indian-designed games. Volunteers teach every game."
notes: "Previously known as the Chai & Games cafe. Reported pricing: about Rs 100 first hour, day passes available (Google reviews)."
```

<a id="gameflix-entertainment-gameflix-cafe"></a>
### Gameflix Entertainment (Gameflix Cafe)

A passion-project board game cafe on MG Road with 250+ games, a Game Master to explain rules, and a full snacks and meals menu.

```yaml
id: "gameflix-entertainment-gameflix-cafe"
name: "Gameflix Entertainment (Gameflix Cafe)"
category: "Board game cafe"
city: "Pune (Camp / MG Road)"
state: "Maharashtra"
address: "Shop 31/32, Aurora Towers, West Wing, MG Road, near Betee, Camp, Pune, Maharashtra 411001"
latitude: "18.517793"
longitude: "73.878557"
google_place_id: "ChIJL45O8gXBwjsRoLLxpa0r5zc"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Gameflix%20Entertainment%20%28Gameflix%20Cafe%29%2C%20Shop%2031/32%2C%20Aurora%20Towers%2C%20West%20Wing%2C%20MG%20Road%2C%20near%20Betee%2C%20Camp%2C%20Pune%2C%20Maharashtra%20411001&query_place_id=ChIJL45O8gXBwjsRoLLxpa0r5zc"
phone: "+91 99609 17813"
hours: "Tue-Sun 12:30-10:00 PM; Mon 4:00-10:00 PM"
google_rating: "4.8 (275 reviews)"
website: ""
instagram: "https://www.instagram.com/gameflix__pune"
icon_url: "https://meeple.in/uploads/logos/aa43c9bf-3286-4c1d-8653-fca63d322113.jpg"
hero_image_url: ""
founder_or_owner: "Nikunj (runs the cafe, per Google reviews)"
blurb: "A passion-project board game cafe on MG Road with 250+ games, a Game Master to explain rules, and a full snacks and meals menu."
notes: ""
```

<a id="the-8-bit-bistro"></a>
### The 8 Bit Bistro

A coffee-forward gaming cafe mixing a PS5 zone and retro games with a board game shelf and Friday group activities.

```yaml
id: "the-8-bit-bistro"
name: "The 8 Bit Bistro"
category: "Hybrid (board games + video games / pool / arcade)"
city: "Pune (Kondhwa / NIBM Road)"
state: "Maharashtra"
address: "Shop 43, Brahma Majestic, NIBM Rd, Kondhwa, Pune, Maharashtra 411048"
latitude: "18.4766732"
longitude: "73.8941228"
google_place_id: "ChIJ3b02ssLrwjsR_90LcHmT2Ao"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=The%208%20Bit%20Bistro%2C%20Shop%2043%2C%20Brahma%20Majestic%2C%20NIBM%20Rd%2C%20Kondhwa%2C%20Pune%2C%20Maharashtra%20411048&query_place_id=ChIJ3b02ssLrwjsR_90LcHmT2Ao"
phone: "+91 88303 25714"
hours: "Daily 8:00 AM-11:00 PM"
google_rating: "4.8 (27 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A coffee-forward gaming cafe mixing a PS5 zone and retro games with a board game shelf and Friday group activities."
notes: ""
```

<a id="comics-brics-cafe"></a>
### Comics & Brics Cafe

A comics-and-board-games hangout with a large game library, game masters, and standout Dungeons & Dragons sessions with detailed miniatures and terrain.

```yaml
id: "comics-brics-cafe"
name: "Comics & Brics Cafe"
category: "Board game cafe"
city: "Pune (Koregaon Park)"
state: "Maharashtra"
address: "A-1, N Main Rd, Liberty Phase 2, Ragvilas Society, Koregaon Park, Pune, Maharashtra 411001"
latitude: "18.5395339"
longitude: "73.8975741"
google_place_id: "ChIJVdxGPADBwjsRgTCG6ccRdEc"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Comics%20%26%20Brics%20Cafe%2C%20A-1%2C%20N%20Main%20Rd%2C%20Liberty%20Phase%202%2C%20Ragvilas%20Society%2C%20Koregaon%20Park%2C%20Pune%2C%20Maharashtra%20411001&query_place_id=ChIJVdxGPADBwjsRgTCG6ccRdEc"
phone: "+91 95458 59754"
hours: ""
google_rating: "4.6 (83 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A comics-and-board-games hangout with a large game library, game masters, and standout Dungeons & Dragons sessions with detailed miniatures and terrain."
notes: ""
```

<a id="the-bored-game-company"></a>
### The Bored Game Company

India's largest modern board game retailer (founded 2018) runs this store with an open-to-play library, weekend strategy sessions and Friday night party games.

```yaml
id: "the-bored-game-company"
name: "The Bored Game Company"
category: "Game store with play area"
city: "Pune (Wanowrie)"
state: "Maharashtra"
address: "Shop 12, Gulmohar Habitat Phase II, Salunke Vihar Rd, Wanowrie, Pune, Maharashtra 411040"
latitude: "18.4826876"
longitude: "73.8936694"
google_place_id: "ChIJe_IHlETBwjsRhiEyD4L6S-k"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=The%20Bored%20Game%20Company%2C%20Shop%2012%2C%20Gulmohar%20Habitat%20Phase%20II%2C%20Salunke%20Vihar%20Rd%2C%20Wanowrie%2C%20Pune%2C%20Maharashtra%20411040&query_place_id=ChIJe_IHlETBwjsRhiEyD4L6S-k"
phone: "+91 87998 02963"
hours: "Mon-Sat 11:00 AM-7:00 PM; Sun closed"
google_rating: "4.5 (185 reviews)"
website: "https://www.boredgamecompany.com/"
instagram: ""
icon_url: "https://www.google.com/s2/favicons?domain=boredgamecompany.com&sz=128"
hero_image_url: ""
founder_or_owner: ""
blurb: "India's largest modern board game retailer (founded 2018) runs this store with an open-to-play library, weekend strategy sessions and Friday night party games."
notes: ""
```

<a id="dice-d-cafe"></a>
### DICE;d Cafe

A Thane board game cafe pairing an extensive library with a Mexican-leaning menu (birria tacos get a lot of love). Hourly play or a full-day pass.

```yaml
id: "dice-d-cafe"
name: "DICE;d Cafe"
category: "Board game cafe"
city: "Thane (Vasant Vihar)"
state: "Maharashtra"
address: "Shop 14, Ashar Edge, Barrister Nath Pai Marg, Vasant Vihar, Thane West, Maharashtra 400610"
latitude: "19.2245822"
longitude: "72.9701071"
google_place_id: "ChIJ1W_zGl255zsR7XYeBXHW3wc"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=DICE%3Bd%20Cafe%2C%20Shop%2014%2C%20Ashar%20Edge%2C%20Barrister%20Nath%20Pai%20Marg%2C%20Vasant%20Vihar%2C%20Thane%20West%2C%20Maharashtra%20400610&query_place_id=ChIJ1W_zGl255zsR7XYeBXHW3wc"
phone: "+91 78873 28644"
hours: "Daily 2:00 PM-12:00 AM"
google_rating: "4.9 (71 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A Thane board game cafe pairing an extensive library with a Mexican-leaning menu (birria tacos get a lot of love). Hourly play or a full-day pass."
notes: "Reported pricing: Rs 120 per person per hour or Rs 450 day pass (Google reviews)."
```

<a id="banana-board-game-club-and-events"></a>
### Banana Board Game Club & Events

A Malad West board game club with 350+ games, friendly hosts who teach the rules, hourly play and snacks.

```yaml
id: "banana-board-game-club-and-events"
name: "Banana Board Game Club & Events"
category: "Board game club / lounge"
city: "Mumbai (Malad West)"
state: "Maharashtra"
address: "Auris Galleria, New Link Rd, opposite Landmark Restaurant, Malad West, Mumbai, Maharashtra 400064"
latitude: "19.1922936"
longitude: "72.8350936"
google_place_id: "ChIJV0t2RQC35zsR5IIv9ge9VbY"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Banana%20Board%20Game%20Club%20%26%20Events%2C%20Auris%20Galleria%2C%20New%20Link%20Rd%2C%20opposite%20Landmark%20Restaurant%2C%20Malad%20West%2C%20Mumbai%2C%20Maharashtra%20400064&query_place_id=ChIJV0t2RQC35zsR5IIv9ge9VbY"
phone: "+91 85918 11722"
hours: "Tue-Sun 2:00-10:00 PM; Mon closed"
google_rating: "5.0 (399 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A Malad West board game club with 350+ games, friendly hosts who teach the rules, hourly play and snacks."
notes: ""
```

<a id="the-boarding-gate-tbg"></a>
### The BOARDing Gate (TBG)

A modern board gaming community in Borivali West that hosts game nights, birthday sessions and corporate events.

```yaml
id: "the-boarding-gate-tbg"
name: "The BOARDing Gate (TBG)"
category: "Board game club / lounge"
city: "Mumbai (Borivali West)"
state: "Maharashtra"
address: "Green Ridge Tower, Chikoowadi, Borivali West, Mumbai, Maharashtra 400092"
latitude: "19.2227934"
longitude: "72.8401934"
google_place_id: "ChIJKXwnxHGx5zsRTQdQuniGxwk"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=The%20BOARDing%20Gate%20%28TBG%29%2C%20Green%20Ridge%20Tower%2C%20Chikoowadi%2C%20Borivali%20West%2C%20Mumbai%2C%20Maharashtra%20400092&query_place_id=ChIJKXwnxHGx5zsRTQdQuniGxwk"
phone: "+91 93213 29111"
hours: ""
google_rating: "4.9 (128 reviews)"
website: ""
instagram: "https://www.instagram.com/theboardinggate_tbg/"
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A modern board gaming community in Borivali West that hosts game nights, birthday sessions and corporate events."
notes: "Hosts scheduled events; check Instagram or message before visiting."
```

<a id="board-game-library-pimpri-chinchwad"></a>
### Board Game Library

A cozy corner penthouse cafe in Bhosari, PCMC, steps from the metro, with games from strategy to deduction. Come solo or with friends for the games, the company and the view. The session fee includes snacks and drinks.

```yaml
id: "board-game-library-pimpri-chinchwad"
name: "Board Game Library"
category: "Board game cafe"
city: "Pimpri-Chinchwad (Bhosari)"
state: "Maharashtra"
address: "Gera's Imperium Gateway Metro Station, Nashik Phata Flyover, opp. Bhosari, Bhosari, Pimpri-Chinchwad, Maharashtra 411034"
latitude: "18.6115131"
longitude: "73.819035"
google_place_id: "ChIJ6x878mO5wjsR1Mk63itY5E4"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Board%20Game%20Library%2C%20Gera%27s%20Imperium%20Gateway%20Metro%20Station%2C%20Nashik%20Phata%20Flyover%2C%20opp.%20Bhosari%2C%20Bhosari%2C%20Pimpri-Chinchwad%2C%20Maharashtra%20411034&query_place_id=ChIJ6x878mO5wjsR1Mk63itY5E4"
phone: "+91 99754 47797"
hours: ""
google_rating: "4.9 (106 reviews)"
website: "https://cardboardstudio.in/"
instagram: "https://www.instagram.com/board_game.library"
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A cozy corner penthouse cafe in Bhosari, PCMC, steps from the metro, with games from strategy to deduction. Come solo or with friends for the games, the company and the view. The session fee includes snacks and drinks."
notes: "Reported sessions of about Rs 350-450 including snacks and drinks (Times of India)."
```

## Karnataka

<a id="board-4-bored-basavanagudi"></a>
### Board 4 Bored (Basavanagudi)

One of Bengaluru's best-known board game cafes: 200+ games, game masters, a full veg menu, and late-night Game Nights Saturdays.

```yaml
id: "board-4-bored-basavanagudi"
name: "Board 4 Bored (Basavanagudi)"
category: "Board game cafe"
city: "Bengaluru (Basavanagudi)"
state: "Karnataka"
address: "3rd Floor, Chaitanya Plaza, No 52, DV Gundappa Rd, Basavanagudi, Bengaluru, Karnataka 560004"
latitude: "12.9405005"
longitude: "77.5714924"
google_place_id: "ChIJQ3KCpPMVrjsRjBpYLmd9xZo"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Board%204%20Bored%20%28Basavanagudi%29%2C%203rd%20Floor%2C%20Chaitanya%20Plaza%2C%20No%2052%2C%20DV%20Gundappa%20Rd%2C%20Basavanagudi%2C%20Bengaluru%2C%20Karnataka%20560004&query_place_id=ChIJQ3KCpPMVrjsRjBpYLmd9xZo"
phone: "+91 96061 73535"
hours: "Daily 12:00-10:30 PM"
google_rating: "4.6 (4042 reviews)"
website: ""
instagram: "https://www.instagram.com/board4bored"
icon_url: "https://meeple.in/uploads/logos/c260aef5-cf16-4976-845f-afa4c14ec530.png"
hero_image_url: ""
founder_or_owner: "Akshatha Kadaba (co-founder, Deccan Herald)"
blurb: "One of Bengaluru's best-known board game cafes: 200+ games, game masters, a full veg menu, and late-night Game Nights Saturdays."
notes: "Reported pricing: about Rs 100-180 per person per hour, Rs 500 day pass (Google reviews, varies by branch and day)."
```

<a id="the-boardgame-den"></a>
### The Boardgame Den

A pioneering weekend board game meetup on Church Street with 300+ games, free coffee, and hosts who seat solo visitors with groups. Weekend turnout has grown to 350-400 players.

```yaml
id: "the-boardgame-den"
name: "The Boardgame Den"
category: "Board game club / lounge"
city: "Bengaluru (Church Street)"
state: "Karnataka"
address: "Pavilion Mall (WeWork), 62/63, Church St, Ashok Nagar, Bengaluru, Karnataka 560001"
latitude: "12.9747217"
longitude: "77.6070256"
google_place_id: "ChIJu5Z8ImIXrjsRpKblI3aIefw"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=The%20Boardgame%20Den%2C%20Pavilion%20Mall%20%28WeWork%29%2C%2062/63%2C%20Church%20St%2C%20Ashok%20Nagar%2C%20Bengaluru%2C%20Karnataka%20560001&query_place_id=ChIJu5Z8ImIXrjsRpKblI3aIefw"
phone: "+91 96866 94048"
hours: "Sat 3:00-8:00 PM; Sun 1:00-7:00 PM (weekend meetups)"
google_rating: "4.9 (134 reviews)"
website: "https://www.theboardgameden.com/"
instagram: "https://www.instagram.com/theboardgameden"
icon_url: "https://meeple.in/uploads/logos/ba6878ae-1aae-4918-8343-317087e529eb.png"
hero_image_url: ""
founder_or_owner: ""
blurb: "A pioneering weekend board game meetup on Church Street with 300+ games, free coffee, and hosts who seat solo visitors with groups. Weekend turnout has grown to 350-400 players."
notes: "Weekends only (Sat afternoon, Sun). Ages 14+."
```

<a id="meeple-syrup-cafe"></a>
### Meeple Syrup Cafe

Grew out of the popular Meeple Syrup meetups into a spacious cafe with a stellar collection, a veg-only menu, and a welcoming crowd for solo visitors.

```yaml
id: "meeple-syrup-cafe"
name: "Meeple Syrup Cafe"
category: "Board game cafe"
city: "Bengaluru (HAL 3rd Stage, near Indiranagar)"
state: "Karnataka"
address: "1st Floor, 473, 10th Main Rd, HAL 3rd Stage, Jeevan Bima Nagar, Bengaluru, Karnataka 560075"
latitude: "12.9690134"
longitude: "77.647985"
google_place_id: "ChIJIdWZTAIRrjsR6XxqskgWMc0"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Meeple%20Syrup%20Cafe%2C%201st%20Floor%2C%20473%2C%2010th%20Main%20Rd%2C%20HAL%203rd%20Stage%2C%20Jeevan%20Bima%20Nagar%2C%20Bengaluru%2C%20Karnataka%20560075&query_place_id=ChIJIdWZTAIRrjsR6XxqskgWMc0"
phone: "+91 76250 50670"
hours: "Tue-Sun 12:00-11:00 PM; Mon closed"
google_rating: "4.9 (182 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: "Akhil (host and founder of the Meeple Syrup meetups, per Google reviews)"
blurb: "Grew out of the popular Meeple Syrup meetups into a spacious cafe with a stellar collection, a veg-only menu, and a welcoming crowd for solo visitors."
notes: ""
```

<a id="koko-nook-cafe"></a>
### KOKO NOOK Cafe

A tropical, Vietnamese-inspired drinks and dessert cafe (layered cups, phin coffee, pandan waffles) that also keeps a board game shelf.

```yaml
id: "koko-nook-cafe"
name: "KOKO NOOK Cafe"
category: "Cafe with a board game library"
city: "Bengaluru (HSR Layout)"
state: "Karnataka"
address: "562, 14th Main Rd, Sector 3, HSR Layout, Bengaluru, Karnataka 560102"
latitude: "12.9082866"
longitude: "77.6381719"
google_place_id: "ChIJ70vvGEUVrjsR-mdLSgD80ZI"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=KOKO%20NOOK%20Cafe%2C%20562%2C%2014th%20Main%20Rd%2C%20Sector%203%2C%20HSR%20Layout%2C%20Bengaluru%2C%20Karnataka%20560102&query_place_id=ChIJ70vvGEUVrjsR-mdLSgD80ZI"
phone: "+91 88676 46667"
hours: "Tue-Sun 8:00 AM-11:00 PM; Mon 12:00-10:00 PM"
google_rating: "4.9 (108 reviews)"
website: "https://www.kokonook.com/"
instagram: "https://www.instagram.com/kokonook_cafe"
icon_url: "https://meeple.in/uploads/logos/0329a082-bf79-4ccf-a00e-8fd6018ea229.jpg"
hero_image_url: ""
founder_or_owner: ""
blurb: "A tropical, Vietnamese-inspired drinks and dessert cafe (layered cups, phin coffee, pandan waffles) that also keeps a board game shelf."
notes: ""
```

<a id="live-the-game"></a>
### Live The Game

A homely HSR venue with about 600 games and themed game nights (flora and fauna, food, resource building) that book out within hours.

```yaml
id: "live-the-game"
name: "Live The Game"
category: "Board game cafe"
city: "Bengaluru (HSR Layout)"
state: "Karnataka"
address: "112, 11th A Main Rd, 7th Sector, HSR Layout, Bengaluru, Karnataka 560102"
latitude: "12.9109749"
longitude: "77.6369128"
google_place_id: "ChIJ-_APpOUVrjsRmaAssxssEyQ"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Live%20The%20Game%2C%20112%2C%2011th%20A%20Main%20Rd%2C%207th%20Sector%2C%20HSR%20Layout%2C%20Bengaluru%2C%20Karnataka%20560102&query_place_id=ChIJ-_APpOUVrjsRmaAssxssEyQ"
phone: "+91 81301 64342"
hours: "Tue-Fri 3:00-10:00 PM; Sat-Sun 12:00-10:00 PM; Mon closed"
google_rating: "4.8 (341 reviews)"
website: ""
instagram: "https://www.instagram.com/livethegame.playitall"
icon_url: ""
hero_image_url: ""
founder_or_owner: "Vale Prasadh (founder, Deccan Herald)"
blurb: "A homely HSR venue with about 600 games and themed game nights (flora and fauna, food, resource building) that book out within hours."
notes: "Reported Rs 150 per person per hour; pre-booking recommended (Google reviews)."
```

<a id="now-boarding-cafe-terminal-2-hsr-layout"></a>
### Now Boarding Cafe - Terminal 2 (HSR Layout)

Now Boarding's second, two-floor outpost in HSR, good for heavier games like Brass and Blood Rage with full-day passes.

```yaml
id: "now-boarding-cafe-terminal-2-hsr-layout"
name: "Now Boarding Cafe - Terminal 2 (HSR Layout)"
category: "Board game cafe"
city: "Bengaluru (HSR Layout)"
state: "Karnataka"
address: "4th & 5th Floor, Anvi Pride, 9th Main Rd, 7th Sector, HSR Layout, Bengaluru, Karnataka 560102"
latitude: "12.9099788"
longitude: "77.6350307"
google_place_id: "ChIJBZuhft4VrjsRSAsM05Qq2ro"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Now%20Boarding%20Cafe%20-%20Terminal%202%20%28HSR%20Layout%29%2C%204th%20%26%205th%20Floor%2C%20Anvi%20Pride%2C%209th%20Main%20Rd%2C%207th%20Sector%2C%20HSR%20Layout%2C%20Bengaluru%2C%20Karnataka%20560102&query_place_id=ChIJBZuhft4VrjsRSAsM05Qq2ro"
phone: "+91 89042 83855"
hours: "Tue-Sun 12:00-10:30/11:00 PM; Mon closed"
google_rating: "4.6 (438 reviews)"
website: "https://www.nowboarding.co.in/"
instagram: "https://www.instagram.com/nowboardingcafe"
icon_url: "https://meeple.in/uploads/logos/326ac80f-e357-4700-8ec7-68b7b3096e41.png"
hero_image_url: "https://static.wixstatic.com/media/58c2ec_7f64b00179934c95b3e198a8621886f8%7Emv2.jpeg/v1/fit/w_2500,h_1330,al_c/58c2ec_7f64b00179934c95b3e198a8621886f8%7Emv2.jpeg"
founder_or_owner: "Avikant Bhardwaj and Sweekruthi Kaveripatnam (co-founders)"
blurb: "Now Boarding's second, two-floor outpost in HSR, good for heavier games like Brass and Blood Rage with full-day passes."
notes: ""
```

<a id="reroll-board-games"></a>
### ReRoll Board Games

One of Bengaluru's largest board gaming collectives, known for Tabletop Thursdays and big International Tabletop Day events.

```yaml
id: "reroll-board-games"
name: "ReRoll Board Games"
category: "Board game club / lounge"
city: "Bengaluru (Indiranagar)"
state: "Karnataka"
address: "24, Paramahansa Yogananda Rd, Defence Colony, Indiranagar, Bengaluru, Karnataka 560071"
latitude: "12.9672474"
longitude: "77.6367111"
google_place_id: "ChIJTZGg7r8TrjsRCys4nJRdPss"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=ReRoll%20Board%20Games%2C%2024%2C%20Paramahansa%20Yogananda%20Rd%2C%20Defence%20Colony%2C%20Indiranagar%2C%20Bengaluru%2C%20Karnataka%20560071&query_place_id=ChIJTZGg7r8TrjsRCys4nJRdPss"
phone: ""
hours: "Thu 7:00-11:00 PM (meetup night)"
google_rating: "5.0 (2 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: "Hiemanshu Sharma, Asma Tajuddin, Karthik Balakrishnan, Mithun Balraj, Sreechand Tavva, Punjit Sharma (Mint)"
blurb: "One of Bengaluru's largest board gaming collectives, known for Tabletop Thursdays and big International Tabletop Day events."
notes: "Community meetup rather than a full-time cafe."
```

<a id="roll-play"></a>
### Roll.Play

An Indiranagar board game cafe with 500+ games, knowledgeable instructors and food that punches above typical game-room fare.

```yaml
id: "roll-play"
name: "Roll.Play"
category: "Board game cafe"
city: "Bengaluru (Indiranagar)"
state: "Karnataka"
address: "3rd Floor, 1333, Paramahansa Yogananda Rd, Stage 3, Indiranagar, Bengaluru, Karnataka 560008"
latitude: "12.9749018"
longitude: "77.6362685"
google_place_id: "ChIJc-c9BtgXrjsRILub6-2zzxI"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Roll.Play%2C%203rd%20Floor%2C%201333%2C%20Paramahansa%20Yogananda%20Rd%2C%20Stage%203%2C%20Indiranagar%2C%20Bengaluru%2C%20Karnataka%20560008&query_place_id=ChIJc-c9BtgXrjsRILub6-2zzxI"
phone: "+91 95913 89320"
hours: "Wed-Mon 12:00-11:00 PM; Tue closed"
google_rating: "4.4 (102 reviews)"
website: ""
instagram: "https://www.instagram.com/rollplay.blr"
icon_url: "https://meeple.in/uploads/logos/8fa2c077-713a-47a2-b4ce-a9659f66d2e6.png"
hero_image_url: ""
founder_or_owner: ""
blurb: "An Indiranagar board game cafe with 500+ games, knowledgeable instructors and food that punches above typical game-room fare."
notes: ""
```

<a id="bangalore-meeples"></a>
### Bangalore Meeples

A host-run gaming space and community (with resident cats) that runs invitation-based game sessions on weekdays.

```yaml
id: "bangalore-meeples"
name: "Bangalore Meeples"
category: "Board game club / lounge"
city: "Bengaluru (Jayanagar)"
state: "Karnataka"
address: "26th Main Rd, TMC Layout 1st Phase, Jayanagar, Bengaluru, Karnataka 560041"
latitude: "12.9143125"
longitude: "77.5848125"
google_place_id: "ChIJUybxT1QVrjsRApk7RmOHE5w"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Bangalore%20Meeples%2C%2026th%20Main%20Rd%2C%20TMC%20Layout%201st%20Phase%2C%20Jayanagar%2C%20Bengaluru%2C%20Karnataka%20560041&query_place_id=ChIJUybxT1QVrjsRApk7RmOHE5w"
phone: ""
hours: "Mon-Fri 3:00-9:00 PM (by invitation)"
google_rating: "4.6 (10 reviews)"
website: ""
instagram: "https://www.instagram.com/blr_meeples/"
icon_url: ""
hero_image_url: ""
founder_or_owner: "Ram (host, per Google reviews)"
blurb: "A host-run gaming space and community (with resident cats) that runs invitation-based game sessions on weekdays."
notes: "Invite or message before visiting."
```

<a id="now-boarding-cafe-jayanagar"></a>
### Now Boarding Cafe (Jayanagar)

A community-first board game cafe with around 700 games, game masters who start your clock only after teaching, Jain and veg options, and regular meetups since 2022.

```yaml
id: "now-boarding-cafe-jayanagar"
name: "Now Boarding Cafe (Jayanagar)"
category: "Board game cafe"
city: "Bengaluru (Jayanagar)"
state: "Karnataka"
address: "Second Floor, 68/150/4, 9th Main Rd, Jayanagar 3rd Block, Bengaluru, Karnataka 560011"
latitude: "12.9338476"
longitude: "77.5837948"
google_place_id: "ChIJrfYaTuMVrjsRh87szDumUOs"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Now%20Boarding%20Cafe%20%28Jayanagar%29%2C%20Second%20Floor%2C%2068/150/4%2C%209th%20Main%20Rd%2C%20Jayanagar%203rd%20Block%2C%20Bengaluru%2C%20Karnataka%20560011&query_place_id=ChIJrfYaTuMVrjsRh87szDumUOs"
phone: "+91 96635 68855"
hours: "Tue-Fri 12:00-10:30 PM; Sat-Sun 12:00-11:00 PM; Mon closed"
google_rating: "4.4 (1864 reviews)"
website: "https://www.nowboarding.co.in/"
instagram: "https://www.instagram.com/nowboardingcafe"
icon_url: "https://meeple.in/uploads/logos/65ad0e6c-8d47-44ea-a6ad-5b32a1af6768.png"
hero_image_url: "https://static.wixstatic.com/media/58c2ec_7f64b00179934c95b3e198a8621886f8%7Emv2.jpeg/v1/fit/w_2500,h_1330,al_c/58c2ec_7f64b00179934c95b3e198a8621886f8%7Emv2.jpeg"
founder_or_owner: "Avikant Bhardwaj and Sweekruthi Kaveripatnam (co-founders, Deccan Herald / Rocket Health)"
blurb: "A community-first board game cafe with around 700 games, game masters who start your clock only after teaching, Jain and veg options, and regular meetups since 2022."
notes: ""
```

<a id="boardroom-cafe-kalyan-nagar"></a>
### Boardroom Cafe (Kalyan Nagar)

A newer board game cafe in HRBR Layout. Very little public information so far.

```yaml
id: "boardroom-cafe-kalyan-nagar"
name: "Boardroom Cafe (Kalyan Nagar)"
category: "Board game cafe"
city: "Bengaluru (Kalyan Nagar / HRBR Layout)"
state: "Karnataka"
address: "2nd Floor, ESP Space, 5AC Plot No 426, HRBR Layout 2nd Block, Kalyan Nagar, Bengaluru, Karnataka 560043"
latitude: "13.025506"
longitude: "77.6393372"
google_place_id: "ChIJ7aqo_BgXrjsR4vCO-7a0LP0"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Boardroom%20Cafe%20%28Kalyan%20Nagar%29%2C%202nd%20Floor%2C%20ESP%20Space%2C%205AC%20Plot%20No%20426%2C%20HRBR%20Layout%202nd%20Block%2C%20Kalyan%20Nagar%2C%20Bengaluru%2C%20Karnataka%20560043&query_place_id=ChIJ7aqo_BgXrjsR4vCO-7a0LP0"
phone: "+91 90634 66052"
hours: ""
google_rating: "5.0 (2 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A board game cafe in HRBR Layout that Google Maps now lists as permanently closed."
status: "closed"
notes: "Editor: marked closed on 28 Nov 2026. Google Maps shows permanently closed (checked 27 Nov 2026). Only 2 reviews, so evidence is thin; some directory sites still list it as open."
```

<a id="buddiezz-cafe"></a>
### Buddiezz Cafe

A creative Koramangala cafe mixing board games with clay art, painting workshops and an easy join-any-table vibe.

```yaml
id: "buddiezz-cafe"
name: "Buddiezz Cafe"
category: "Board game cafe"
city: "Bengaluru (Koramangala)"
state: "Karnataka"
address: "4th floor, 614, 80 Feet Rd, next to Glen Bake House, 6th Block, Koramangala, Bengaluru, Karnataka 560095"
latitude: "12.9380577"
longitude: "77.6262773"
google_place_id: "ChIJtd8JzuoVrjsR6Rn_d2ioDBk"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Buddiezz%20Cafe%2C%204th%20floor%2C%20614%2C%2080%20Feet%20Rd%2C%20next%20to%20Glen%20Bake%20House%2C%206th%20Block%2C%20Koramangala%2C%20Bengaluru%2C%20Karnataka%20560095&query_place_id=ChIJtd8JzuoVrjsR6Rn_d2ioDBk"
phone: "+91 97110 18397"
hours: "Tue-Sun from 1:00/1:30 PM to 10:30/11:00 PM; Mon closed"
google_rating: "4.8 (352 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: "Bharti (owner, per Google reviews)"
blurb: "A creative Koramangala cafe mixing board games with clay art, painting workshops and an easy join-any-table vibe."
notes: "Reviews mention a Rs 100 food coupon included with play."
```

<a id="keyples-klub"></a>
### Keyples Klub

A board game club in Diamond District on Old Airport Road. Very little public information so far.

```yaml
id: "keyples-klub"
name: "Keyples Klub"
category: "Board game club / lounge"
city: "Bengaluru (Old Airport Road)"
state: "Karnataka"
address: "Diamond District, P 71, HAL Old Airport Rd, Kodihalli, Bengaluru, Karnataka 560071"
latitude: "12.9586162"
longitude: "77.6440291"
google_place_id: "ChIJr6RymQkVrjsRr_kN-TLLHaw"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Keyples%20Klub%2C%20Diamond%20District%2C%20P%2071%2C%20HAL%20Old%20Airport%20Rd%2C%20Kodihalli%2C%20Bengaluru%2C%20Karnataka%20560071&query_place_id=ChIJr6RymQkVrjsRr_kN-TLLHaw"
phone: ""
hours: ""
google_rating: "5.0 (6 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A board game club in Diamond District on Old Airport Road. Very little public information so far."
notes: "Thin Google listing; verify before publishing."
```

<a id="board-4-bored-rr-nagar"></a>
### Board 4 Bored (RR Nagar)

The west Bengaluru branch of Board 4 Bored, with the same big library, rules-teaching staff and family-friendly menu.

```yaml
id: "board-4-bored-rr-nagar"
name: "Board 4 Bored (RR Nagar)"
category: "Board game cafe"
city: "Bengaluru (Rajarajeshwari Nagar)"
state: "Karnataka"
address: "3rd floor, Raghavendra Arcade, No 193, Jawaharlal Nehru Rd, BEML Layout 4th Stage, Rajarajeshwari Nagar, Bengaluru, Karnataka 560098"
latitude: "12.9136505"
longitude: "77.5209028"
google_place_id: "ChIJE24w8do_rjsR1ZdVj_u1jbQ"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Board%204%20Bored%20%28RR%20Nagar%29%2C%203rd%20floor%2C%20Raghavendra%20Arcade%2C%20No%20193%2C%20Jawaharlal%20Nehru%20Rd%2C%20BEML%20Layout%204th%20Stage%2C%20Rajarajeshwari%20Nagar%2C%20Bengaluru%2C%20Karnataka%20560098&query_place_id=ChIJE24w8do_rjsR1ZdVj_u1jbQ"
phone: "+91 96061 73535"
hours: "Mon-Fri 12:00-10:30 PM; Sat-Sun 12:00-11:00 PM"
google_rating: "4.7 (1241 reviews)"
website: ""
instagram: "https://www.instagram.com/board4bored"
icon_url: "https://meeple.in/uploads/logos/55962414-60c3-4aab-8b31-55b8eaa5690f.png"
hero_image_url: ""
founder_or_owner: "Akshatha Kadaba (co-founder, Deccan Herald)"
blurb: "The west Bengaluru branch of Board 4 Bored, with the same big library, rules-teaching staff and family-friendly menu."
notes: "Reported pricing: Rs 80/hr weekdays, Rs 100/hr weekends, group discounts (Google reviews)."
```

<a id="board-game-inc"></a>
### Board Game Inc

A cosy cafe in Bengaluru's corporate belt with modern board games, compact wholesome meals and a walk-ins-welcome, no-rush attitude.

```yaml
id: "board-game-inc"
name: "Board Game Inc"
category: "Board game cafe"
city: "Bengaluru (Sarjapur Road / Kaikondrahalli)"
state: "Karnataka"
address: "Second floor, Shiv Ganga Complex, 56/1C, Sarjapur Rd, above Subway, Kaikondrahalli, Bengaluru, Karnataka 560035"
latitude: "12.9130434"
longitude: "77.6802079"
google_place_id: "ChIJH-PLgkMTrjsR5NinGhrWiOI"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Board%20Game%20Inc%2C%20Second%20floor%2C%20Shiv%20Ganga%20Complex%2C%2056/1C%2C%20Sarjapur%20Rd%2C%20above%20Subway%2C%20Kaikondrahalli%2C%20Bengaluru%2C%20Karnataka%20560035&query_place_id=ChIJH-PLgkMTrjsR5NinGhrWiOI"
phone: "+91 88669 12555"
hours: "10:00 AM-11:00 PM, Tuesdays closed"
google_rating: "4.6 (34 reviews)"
website: "https://www.boardgameinc.com/"
instagram: "https://www.instagram.com/board_game_inc"
icon_url: "https://meeple.in/uploads/logos/ee981346-02c1-4ed6-a5d9-7779124f4618.jpg"
hero_image_url: "https://boardgameinc.com/og-image.jpg"
founder_or_owner: "Mukti and Sreenivas (hosts, per Google reviews)"
blurb: "A cosy cafe in Bengaluru's corporate belt with modern board games, compact wholesome meals and a walk-ins-welcome, no-rush attitude."
notes: "Hero is the website's share image and looks like a stock/illustrative photo, not the venue. Rs 100 per person per hour or Rs 400 full day (meeple.in). Closed Tuesdays."
```

<a id="boardroom-cafe-whitefield"></a>
### Boardroom Cafe (Whitefield)

Whitefield sibling of Boardroom Cafe in the EPIP tech zone, open daily till late.

```yaml
id: "boardroom-cafe-whitefield"
name: "Boardroom Cafe (Whitefield)"
category: "Board game cafe"
city: "Bengaluru (Whitefield / EPIP)"
state: "Karnataka"
address: "2nd Floor, Plot 74, EPIP Rd Number 3, KIADB, Whitefield, Bengaluru, Karnataka 560066"
latitude: "12.9800091"
longitude: "77.7245911"
google_place_id: "ChIJ93Vex9MRrjsRvCAZybGp8EM"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Boardroom%20Cafe%20%28Whitefield%29%2C%202nd%20Floor%2C%20Plot%2074%2C%20EPIP%20Rd%20Number%203%2C%20KIADB%2C%20Whitefield%2C%20Bengaluru%2C%20Karnataka%20560066&query_place_id=ChIJ93Vex9MRrjsRvCAZybGp8EM"
phone: "+91 90634 66052"
hours: "Daily 12:00-11:30 PM"
google_rating: "3.3 (7 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "Whitefield sibling of Boardroom Cafe in the EPIP tech zone, open daily till late."
notes: "Thin Google listing with mixed reviews; verify before publishing."
```

<a id="humming-board"></a>
### Humming Board

Davangere's dedicated board game space with a diverse collection and staff who know the rules and help you pick.

```yaml
id: "humming-board"
name: "Humming Board"
category: "Board game cafe"
city: "Davangere"
state: "Karnataka"
address: "MCC B Block, Davangere, Karnataka 577004"
latitude: "14.4498874"
longitude: "75.914499"
google_place_id: "ChIJK6_GUgAlujsRDWqaHYFC5j8"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Humming%20Board%2C%20MCC%20B%20Block%2C%20Davangere%2C%20Karnataka%20577004&query_place_id=ChIJK6_GUgAlujsRDWqaHYFC5j8"
phone: "+91 72040 02333"
hours: "Daily 11:00 AM-1:30 PM, 2:30-10:00 PM"
google_rating: "5.0 (83 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: "Shambhu (per Google reviews)"
blurb: "Davangere's dedicated board game space with a diverse collection and staff who know the rules and help you pick."
notes: ""
```

<a id="bored-bored-game-club"></a>
### Bored? (Bored Game Club)

A Mangaluru hangout combining board games, PS5 setups, pool and a bookable VIP room, with good food.

```yaml
id: "bored-bored-game-club"
name: "Bored? (Bored Game Club)"
category: "Hybrid (board games + video games / pool / arcade)"
city: "Mangaluru (Kadri)"
state: "Karnataka"
address: "First Floor, Suma Sadana, Shivabagh, Mallikatte, Kadri, Mangaluru, Karnataka 575002"
latitude: "12.8801394"
longitude: "74.8570452"
google_place_id: "ChIJr0ivyYtbozsRNqNZJrpnKjc"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Bored%3F%20%28Bored%20Game%20Club%29%2C%20First%20Floor%2C%20Suma%20Sadana%2C%20Shivabagh%2C%20Mallikatte%2C%20Kadri%2C%20Mangaluru%2C%20Karnataka%20575002&query_place_id=ChIJr0ivyYtbozsRNqNZJrpnKjc"
phone: "+91 81476 74993"
hours: "Daily 10:30 AM-10:30 PM"
google_rating: "4.8 (87 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A Mangaluru hangout combining board games, PS5 setups, pool and a bookable VIP room, with good food."
notes: ""
```

<a id="house-of-games-hog"></a>
### House of Games (HOG)

Mysore's first board game cafe: 'We teach, you play', with strategy, party and brain games, a kid-friendly menu and a birthday-party setup.

```yaml
id: "house-of-games-hog"
name: "House of Games (HOG)"
category: "Board game cafe"
city: "Mysuru (Gokulam)"
state: "Karnataka"
address: "KRS Rd, next to CEG Hospital, Gokulam 1st Stage, Mysuru, Karnataka 570002"
latitude: "12.3299512"
longitude: "76.6327763"
google_place_id: "ChIJJ3a2mNZ7rzsRv-BEnakavkk"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=House%20of%20Games%20%28HOG%29%2C%20KRS%20Rd%2C%20next%20to%20CEG%20Hospital%2C%20Gokulam%201st%20Stage%2C%20Mysuru%2C%20Karnataka%20570002&query_place_id=ChIJJ3a2mNZ7rzsRv-BEnakavkk"
phone: "+91 73384 51941"
hours: "Daily 10:30 AM-10:30 PM"
google_rating: "4.8 (144 reviews)"
website: ""
instagram: "https://www.instagram.com/houseofgamesmysore"
icon_url: "https://meeple.in/uploads/logos/4f65d752-5060-44ac-ad66-77174d5e245c.jpg"
hero_image_url: ""
founder_or_owner: ""
blurb: "Mysore's first board game cafe: 'We teach, you play', with strategy, party and brain games, a kid-friendly menu and a birthday-party setup."
notes: ""
```

<a id="untangle-mysore"></a>
### Untangle Mysore

A gadget-free board game, puzzle and cafe space for all ages, including Karnataka-themed jigsaws and a kids' section.

```yaml
id: "untangle-mysore"
name: "Untangle Mysore"
category: "Puzzle & board game cafe"
city: "Mysuru (Vijayanagar)"
state: "Karnataka"
address: "First Floor, 511, Kalidasa Rd, above Viveka Clinic, Vijayanagar 1st Stage, Mysuru, Karnataka 570017"
latitude: "12.3259237"
longitude: "76.6158901"
google_place_id: "ChIJ9_hcx5F7rzsRhT7qbCVRE-U"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Untangle%20Mysore%2C%20First%20Floor%2C%20511%2C%20Kalidasa%20Rd%2C%20above%20Viveka%20Clinic%2C%20Vijayanagar%201st%20Stage%2C%20Mysuru%2C%20Karnataka%20570017&query_place_id=ChIJ9_hcx5F7rzsRhT7qbCVRE-U"
phone: "+91 98452 23880"
hours: "Tue-Sun 11:00 AM-10:00 PM; Mon closed"
google_rating: "4.9 (193 reviews)"
website: ""
instagram: "https://www.instagram.com/untangle.mysore"
icon_url: "https://meeple.in/uploads/logos/c8f8abc5-2409-456b-b507-a9d1ec5b27ef.jpg"
hero_image_url: ""
founder_or_owner: ""
blurb: "A gadget-free board game, puzzle and cafe space for all ages, including Karnataka-themed jigsaws and a kids' section."
notes: ""
```

<!-- Added 26 Nov 2026 from its Google Maps listing "Pages n Play Books And Toy Library Electronic City" (categories include Board game club and Toy library). Hours and rating are a Maps snapshot. -->
<a id="pages-n-play-electronic-city"></a>
### Pages n Play

A books, games and toy library in Electronic City that Google Maps also lists as a board game club.

```yaml
id: "pages-n-play-electronic-city"
name: "Pages n Play"
category: "Board game club / lounge"
city: "Bengaluru (Electronic City)"
state: "Karnataka"
address: "1st Floor, Chandramalli Business Center, Doddathogur Rd, near Ajmera Villows, Electronic City Phase I, Bengaluru, Karnataka 560100"
latitude: "12.8455922"
longitude: "77.6473447"
google_place_id: "ChIJ-3olWntrrjsRnrgtWLH-608"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Pages%20n%20Play%20Books%20And%20Toy%20Library%20Electronic%20City%2C%201st%20Floor%2C%20Chandramalli%20Business%20Center%2C%20Doddathogur%20Rd%2C%20near%20Ajmera%20Villows%2C%20Electronic%20City%20Phase%20I%2C%20Bengaluru%2C%20Karnataka%20560100&query_place_id=ChIJ-3olWntrrjsRnrgtWLH-608"
phone: "+91 97315 18091"
hours: "Mon-Sat 11:30 AM-8:30 PM (Wed from 11:00 AM); Sun 12:00 PM-8:30 PM"
google_rating: "4.6 (112 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A books, games and toy library in Electronic City that Google Maps also lists as a board game club."
notes: ""
```

<a id="boardies-hsr-layout"></a>
### Boardies

A terrace in HSR Layout with 200+ games on the shelf and open game nights on Wednesdays and Saturdays, plus open mics, sports and workshops.

```yaml
id: "boardies-hsr-layout"
name: "Boardies"
category: "Board game club / lounge"
city: "Bengaluru (HSR Layout)"
state: "Karnataka"
address: "495, 17th Cross Rd, 24th Main, Parangi Palaya, Sector 2, HSR Layout, Bengaluru, Karnataka 560102"
latitude: "12.9116823"
longitude: "77.6495233"
google_place_id: "ChIJBy0DJoETrjsRA8bXgxdIQJM"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Boardies%2C%20495%2C%2017th%20Cross%20Rd%2C%2024th%20Main%2C%20Parangi%20Palaya%2C%20Sector%202%2C%20HSR%20Layout%2C%20Bengaluru%2C%20Karnataka%20560102&query_place_id=ChIJBy0DJoETrjsRA8bXgxdIQJM"
phone: "+91 90871 21700"
hours: "Open game tables Wed and Sat from 7:00 PM"
google_rating: "4.9 (106 reviews)"
website: "https://boardiess.com/"
instagram: "https://www.instagram.com/boardiess/"
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A terrace in HSR Layout with 200+ games on the shelf and open game nights on Wednesdays and Saturdays, plus open mics, sports and workshops."
notes: "Game nights are walk-in; volunteers teach the rules."
```

## Telangana

<a id="paradice-board-gamer-s-haven"></a>
### ParaDice - Board Gamer's Haven

A massive game library right inside Begumpet Metro Station (Exit A). Reviews say it is the rebranded and relocated AMMUSEUM from Himayatnagar.

```yaml
id: "paradice-board-gamer-s-haven"
name: "ParaDice - Board Gamer's Haven"
category: "Board game cafe"
city: "Hyderabad (Begumpet Metro Station)"
state: "Telangana"
address: "1st Floor, Lower Concourse, Begumpet Metro Station (Exit A), Uma Nagar, Begumpet, Hyderabad, Telangana 500016"
latitude: "17.4373761"
longitude: "78.4569601"
google_place_id: "ChIJbSl_a_KRyzsRk56qvj5zvXg"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=ParaDice%20-%20Board%20Gamer%27s%20Haven%2C%201st%20Floor%2C%20Lower%20Concourse%2C%20Begumpet%20Metro%20Station%20%28Exit%20A%29%2C%20Uma%20Nagar%2C%20Begumpet%2C%20Hyderabad%2C%20Telangana%20500016&query_place_id=ChIJbSl_a_KRyzsRk56qvj5zvXg"
phone: "+91 85550 07077"
hours: "Daily 11:00 AM-11:00 PM"
google_rating: "4.7 (94 reviews)"
website: "https://paradiceboardgaming.com/"
instagram: "https://www.instagram.com/paradice.begumpet"
icon_url: "https://meeple.in/uploads/logos/c71a8b5a-0ee3-4b95-bce7-6b98ca2e3f22.png"
hero_image_url: ""
founder_or_owner: ""
blurb: "A massive game library right inside Begumpet Metro Station (Exit A). Reviews say it is the rebranded and relocated AMMUSEUM from Himayatnagar."
notes: "Old AMMUSEUM listing (Himayatnagar, place_id ChIJz0nSa4SZyzsRQvtlOlmlT9Q) may still show on Google. meeple.in lists a Madhapur address; confirm current locations."
```

<a id="the-board-game-cafe"></a>
### The Board Game Cafe

A long-running Himayatnagar cafe with board and card games plus PC and PlayStation gaming, and a full multi-cuisine menu.

```yaml
id: "the-board-game-cafe"
name: "The Board Game Cafe"
category: "Hybrid (board games + video games / pool / arcade)"
city: "Hyderabad (Himayatnagar)"
state: "Telangana"
address: "4th Floor, Tirumala Estate, Old MLA Quarters Rd, Himayatnagar, Hyderabad, Telangana 500029"
latitude: "17.3998369"
longitude: "78.4866841"
google_place_id: "ChIJs04iX86ZyzsRYcdHD7IQd-Q"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=The%20Board%20Game%20Cafe%2C%204th%20Floor%2C%20Tirumala%20Estate%2C%20Old%20MLA%20Quarters%20Rd%2C%20Himayatnagar%2C%20Hyderabad%2C%20Telangana%20500029&query_place_id=ChIJs04iX86ZyzsRYcdHD7IQd-Q"
phone: "+91 63014 29011"
hours: "Daily 11:00 AM-11:00 PM"
google_rating: "4.3 (2209 reviews)"
website: ""
instagram: "https://www.instagram.com/theboardgamecafe"
icon_url: "https://meeple.in/uploads/logos/eeb43576-3dc3-4fdd-8f84-b354c9967e1c.png"
hero_image_url: ""
founder_or_owner: ""
blurb: "A long-running Himayatnagar cafe with board and card games plus PC and PlayStation gaming, and a full multi-cuisine menu."
notes: ""
```

<a id="get-on-board-cafe"></a>
### Get On Board Cafe

Widely billed as India's largest board game collection (700+ games, much of it the owners' personal collection built over 15 years in the US and France), with game gurus and rooftop seating.

```yaml
id: "get-on-board-cafe"
name: "Get On Board Cafe"
category: "Board game cafe"
city: "Hyderabad (Jubilee Hills)"
state: "Telangana"
address: "3rd floor, 308, Road No. 36, above Nykaa, Aditya Enclave, Venkatagiri, Jubilee Hills, Hyderabad, Telangana 500033"
latitude: "17.4354237"
longitude: "78.4025694"
google_place_id: "ChIJNV7CEEaRyzsRrsZFrNlLtUc"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Get%20On%20Board%20Cafe%2C%203rd%20floor%2C%20308%2C%20Road%20No.%2036%2C%20above%20Nykaa%2C%20Aditya%20Enclave%2C%20Venkatagiri%2C%20Jubilee%20Hills%2C%20Hyderabad%2C%20Telangana%20500033&query_place_id=ChIJNV7CEEaRyzsRrsZFrNlLtUc"
phone: "+91 93939 49363"
hours: "Mon-Fri 1:30-10:00 PM; Sat-Sun 1:30-11:00 PM"
google_rating: "4.8 (4028 reviews)"
website: ""
instagram: "https://www.instagram.com/getonboardcafe"
icon_url: "https://meeple.in/uploads/logos/fcd872ec-d919-4792-b908-bb1b7845b878.png"
hero_image_url: ""
founder_or_owner: "Sireesha Behara (owner, The News Minute)"
blurb: "Widely billed as India's largest board game collection (700+ games, much of it the owners' personal collection built over 15 years in the US and France), with game gurus and rooftop seating."
notes: ""
```

<a id="the-game-room-cafe-gachibowli"></a>
### The Game Room Cafe

A Gachibowli cafe with a large board game collection alongside PS5 gaming, food and drinks.

```yaml
id: "the-game-room-cafe-gachibowli"
name: "The Game Room Cafe"
category: "Hybrid (board games + video games / pool / arcade)"
city: "Hyderabad (Gachibowli)"
state: "Telangana"
address: "Vinayak Nagar, Indira Nagar, Gachibowli, Hyderabad, Telangana 500032"
latitude: "17.4416947"
longitude: "78.3579426"
google_place_id: "ChIJXYaAehiTyzsRG0PO7N8vEe8"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=The%20Game%20Room%20Cafe%2C%20Vinayak%20Nagar%2C%20Indira%20Nagar%2C%20Gachibowli%2C%20Hyderabad%2C%20Telangana%20500032&query_place_id=ChIJXYaAehiTyzsRG0PO7N8vEe8"
phone: "+91 77022 64401"
hours: ""
google_rating: "4.9 (281 reviews)"
website: "https://thegameroomcafe.com/"
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A Gachibowli cafe with a large board game collection alongside PS5 gaming, food and drinks."
notes: ""
```

<a id="game-night-cafe-kothapet"></a>
### Game Night Cafe

A pure vegetarian cafe in Kothapet with hundreds of board games to choose from.

```yaml
id: "game-night-cafe-kothapet"
name: "Game Night Cafe"
category: "Board game cafe"
city: "Hyderabad (Kothapet)"
state: "Telangana"
address: "Alkapuri, Road No. 7, Ramakrishnapuram, Kothapet, Hyderabad, Telangana 500102"
latitude: "17.3662848"
longitude: "78.5515316"
google_place_id: "ChIJIwofLgCZyzsRDxdwTHa6WL8"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Game%20Night%20Cafe%2C%20Alkapuri%2C%20Road%20No.%207%2C%20Ramakrishnapuram%2C%20Kothapet%2C%20Hyderabad%2C%20Telangana%20500102&query_place_id=ChIJIwofLgCZyzsRDxdwTHa6WL8"
phone: "+91 80999 19649"
hours: "Daily 11:00 AM-11:00 PM"
google_rating: "4.4 (61 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A pure vegetarian cafe in Kothapet with hundreds of board games to choose from."
notes: ""
```

## Tamil Nadu

<a id="house-of-games-chennai"></a>
### House of Games (Chennai)

Kilpauk cafe, now closed. A Chennai reader reported this on 26 Nov 2026.

```yaml
id: "house-of-games-chennai"
name: "House of Games (Chennai)"
category: "Board game cafe"
city: "Chennai (Kilpauk)"
state: "Tamil Nadu"
address: "106/26, Landons Road, Kilpauk, Chennai, Tamil Nadu 600010"
latitude: "13.080187"
longitude: "80.2386689"
google_place_id: ""
google_maps_url: "https://www.google.com/maps/search/?api=1&query=13.080187,80.2386689"
phone: ""
hours: ""
google_rating: ""
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A board game cafe in Kilpauk that has now closed."
status: "closed"
notes: "Editor: marked closed on 26 Nov 2026 after a Chennai reader report. Zomato lists House of Games at 106/26 Landons Road, Kilpauk as permanently closed. The founder wrote in April 2026 that the team rebranded and moved to OMR, Navalur, as The Chamber of Board Games, which is already listed. Coordinates were from the ZZtoZZ map and match the Kilpauk area."
```

<a id="the-board-game-lounge"></a>
### The Board Game Lounge

Chennai's first cafe dedicated to modern tabletop games (opened 2019), born out of the Chennai Board Gamers community. Hobbyist-minded, with hosts who teach and a small menu (the brownie is a favourite).

```yaml
id: "the-board-game-lounge"
name: "The Board Game Lounge"
category: "Board game cafe"
city: "Chennai (Adyar)"
state: "Tamil Nadu"
address: "1st Floor, Sreela Terrace, 105, Gandhi Nagar 1st Main Rd, Adyar, Chennai, Tamil Nadu 600020"
latitude: "13.0086284"
longitude: "80.2587167"
google_place_id: "ChIJf5r5vbpnUjoR75_N6wnap9I"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=The%20Board%20Game%20Lounge%2C%201st%20Floor%2C%20Sreela%20Terrace%2C%20105%2C%20Gandhi%20Nagar%201st%20Main%20Rd%2C%20Adyar%2C%20Chennai%2C%20Tamil%20Nadu%20600020&query_place_id=ChIJf5r5vbpnUjoR75_N6wnap9I"
phone: "+91 80729 06499"
hours: "Tue-Sun 2:00-10:00 PM; Mon closed"
google_rating: "4.8 (326 reviews)"
website: "https://theboardgamelounge.in/"
instagram: ""
icon_url: "https://www.google.com/s2/favicons?domain=theboardgamelounge.in&sz=128"
hero_image_url: ""
founder_or_owner: "Arjun Sukumaran and Chitra Appasami (Deccan Herald / LBB)"
blurb: "Chennai's first cafe dedicated to modern tabletop games (opened 2019), born out of the Chennai Board Gamers community. Hobbyist-minded, with hosts who teach and a small menu (the brownie is a favourite)."
notes: "Book ahead. Reported Rs 300 per person (Google reviews)."
```

<a id="agh-antique-gaming-house"></a>
### AGH - Antique Gaming House

A beautifully themed board game cafe with a wide, unusual collection and warm staff, open till 11:30 PM.

```yaml
id: "agh-antique-gaming-house"
name: "AGH - Antique Gaming House"
category: "Board game cafe"
city: "Chennai (Anna Nagar East)"
state: "Tamil Nadu"
address: "15, First Floor, Nirmala Nilayam, C-Block 8th St, Anna Nagar East, Chennai, Tamil Nadu 600030"
latitude: "13.0836403"
longitude: "80.2245066"
google_place_id: "ChIJ1QK0IEJlUjoR_fxC22hxxT4"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=AGH%20-%20Antique%20Gaming%20House%2C%2015%2C%20First%20Floor%2C%20Nirmala%20Nilayam%2C%20C-Block%208th%20St%2C%20Anna%20Nagar%20East%2C%20Chennai%2C%20Tamil%20Nadu%20600030&query_place_id=ChIJ1QK0IEJlUjoR_fxC22hxxT4"
phone: "+91 97903 46863"
hours: "Daily 12:00-11:30 PM"
google_rating: "5.0 (755 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A beautifully themed board game cafe with a wide, unusual collection and warm staff, open till 11:30 PM."
notes: ""
```

<a id="the-board-room-anna-nagar"></a>
### The Board Room (Anna Nagar)

The Board Room's Anna Nagar branch, with its own kitchen, game gurus and quiz nights.

```yaml
id: "the-board-room-anna-nagar"
name: "The Board Room (Anna Nagar)"
category: "Board game cafe"
city: "Chennai (Anna Nagar)"
state: "Tamil Nadu"
address: "30, 4th Ave, AG Block, River View Colony, Anna Nagar, Chennai, Tamil Nadu 600040"
latitude: "13.082187"
longitude: "80.2157602"
google_place_id: "ChIJDQmmkGNlUjoR9Y1Z-ly5xAw"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=The%20Board%20Room%20%28Anna%20Nagar%29%2C%2030%2C%204th%20Ave%2C%20AG%20Block%2C%20River%20View%20Colony%2C%20Anna%20Nagar%2C%20Chennai%2C%20Tamil%20Nadu%20600040&query_place_id=ChIJDQmmkGNlUjoR9Y1Z-ly5xAw"
phone: "+91 89259 10400"
hours: "Daily 11:00 AM-10:00 PM"
google_rating: "4.5 (1569 reviews)"
website: "https://theboardroomindia.com/"
instagram: ""
icon_url: "https://www.google.com/s2/favicons?domain=theboardroomindia.com&sz=128"
hero_image_url: "https://framerusercontent.com/assets/CUEsTYx1LggT4LUUwoYDVKmp68.png"
founder_or_owner: "Sriram Mahalingam, Varun and Shravan (co-founders)"
blurb: "The Board Room's Anna Nagar branch, with its own kitchen, game gurus and quiz nights."
notes: "Reported entry Rs 100 weekdays / Rs 150 weekends (Google reviews)."
```

<a id="play-bae-cafe-besant-nagar"></a>
### Play Bae Cafe (Besant Nagar)

A bright beach-side cafe near Elliot's Beach with a full menu and board games taught by staff.

```yaml
id: "play-bae-cafe-besant-nagar"
name: "Play Bae Cafe (Besant Nagar)"
category: "Cafe with a board game library"
city: "Chennai (Besant Nagar)"
state: "Tamil Nadu"
address: "1st Floor, No 13, 5th Ave, Besant Nagar, Chennai, Tamil Nadu 600090"
latitude: "13.0027885"
longitude: "80.2722267"
google_place_id: "ChIJLXq4BT5nUjoR0LzEGnqZWSE"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Play%20Bae%20Cafe%20%28Besant%20Nagar%29%2C%201st%20Floor%2C%20No%2013%2C%205th%20Ave%2C%20Besant%20Nagar%2C%20Chennai%2C%20Tamil%20Nadu%20600090&query_place_id=ChIJLXq4BT5nUjoR0LzEGnqZWSE"
phone: "+91 78258 99949"
hours: "Daily 11:00 AM-11:00 PM"
google_rating: "4.6 (355 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A bright beach-side cafe near Elliot's Beach with a full menu and board games taught by staff."
notes: ""
```

<a id="well-played-board-game-cafe"></a>
### Well Played Board Game Cafe

200+ games from solo to 30+ player party games, plus puzzles and short eats, a short walk from Elliot's Beach.

```yaml
id: "well-played-board-game-cafe"
name: "Well Played Board Game Cafe"
category: "Board game cafe"
city: "Chennai (Besant Nagar)"
state: "Tamil Nadu"
address: "1st Floor, 15/3, 4th Main Rd, Besant Nagar, Chennai, Tamil Nadu 600090"
latitude: "13.0008617"
longitude: "80.2693707"
google_place_id: "ChIJRzBbrjNnUjoR2pHreFBg0gI"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Well%20Played%20Board%20Game%20Cafe%2C%201st%20Floor%2C%2015/3%2C%204th%20Main%20Rd%2C%20Besant%20Nagar%2C%20Chennai%2C%20Tamil%20Nadu%20600090&query_place_id=ChIJRzBbrjNnUjoR2pHreFBg0gI"
phone: "+91 96772 36458"
hours: "Mon-Fri 12:00-11:00 PM; Sat-Sun 11:00 AM-11:00 PM"
google_rating: "4.8 (39 reviews)"
website: ""
instagram: "https://www.instagram.com/wellplayed_boardgamecafe"
icon_url: "https://meeple.in/uploads/logos/8219570d-bf39-4be0-b99f-0a9fdbabca62.jpg"
hero_image_url: ""
founder_or_owner: ""
blurb: "200+ games from solo to 30+ player party games, plus puzzles and short eats, a short walk from Elliot's Beach."
notes: "Entry Rs 150 (meeple.in)."
```

<a id="gameistry-entertainment"></a>
### Gameistry Entertainment

Started in 2017 as a corporate games company, Gameistry opened this cafe in 2019 and now claims 1300-1500+ games, glass cabins for groups and seating for about 48.

```yaml
id: "gameistry-entertainment"
name: "Gameistry Entertainment"
category: "Board game cafe"
city: "Chennai (Egmore)"
state: "Tamil Nadu"
address: "2nd Floor, SCM Jamaldeen Chambers, Red Cross Rd, Egmore, Chennai, Tamil Nadu 600008"
latitude: "13.0686521"
longitude: "80.25793209999999"
google_place_id: "ChIJB8QpV09nUjoRN6q9mftM3h8"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Gameistry%20Entertainment%2C%202nd%20Floor%2C%20SCM%20Jamaldeen%20Chambers%2C%20Red%20Cross%20Rd%2C%20Egmore%2C%20Chennai%2C%20Tamil%20Nadu%20600008&query_place_id=ChIJB8QpV09nUjoRN6q9mftM3h8"
phone: "+91 96136 96137"
hours: "Monday: 11:00 AM - 10:00 PM; Tuesday: 11:00 AM - 10:00 PM; Wednesday: 11:00 AM - 10:00 PM; Thursday: 11:00 AM - 10:00 PM; Friday: 11:00 AM - 10:00 PM; Saturday: 11:00 AM - 10:00 PM; Sunday: 11:00 AM - 10:00 PM"
google_rating: "4.7 (3599 reviews)"
website: "https://www.gameistry.in/"
instagram: "https://www.instagram.com/gameistry_entertainment"
icon_url: "https://meeple.in/uploads/logos/50bc6edc-7055-4ea3-872b-e8452c35cf05.png"
hero_image_url: "https://static.wixstatic.com/media/155dc1_f02676020bc1495d891403de81e9f080%7Emv2.jpeg/v1/fit/w_2500,h_1330,al_c/155dc1_f02676020bc1495d891403de81e9f080%7Emv2.jpeg"
founder_or_owner: "V Vijaykumar (founder and CEO, The Hindu)"
blurb: "Started in 2017 as a corporate games company, Gameistry opened this cafe in 2019 and now claims 1300-1500+ games, glass cabins for groups and seating for about 48."
notes: ""
```

<a id="castle-of-games"></a>
### Castle of Games

Board games, LEGO sets and jigsaws in pristine condition, with staff who can teach heavy euros like Brass: Birmingham. Formerly The Board Game Castle (merged 26 Nov 2026; the old slug redirects here).

```yaml
id: "castle-of-games"
name: "Castle of Games"
category: "Board game cafe"
city: "Chennai (Ekkatuthangal)"
state: "Tamil Nadu"
address: "4th Floor, Nexus Towers, 69 Jawaharlal Nehru Salai, Ekkatuthangal, Chennai, Tamil Nadu 600032"
latitude: "13.0228527"
longitude: "80.2062906"
google_place_id: "ChIJY6nRjTJnUjoRbtYa6UL2qOE"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Castle%20of%20Games%2C%204th%20Floor%2C%20Nexus%20Towers%2C%2069%20Jawaharlal%20Nehru%20Salai%2C%20Ekkatuthangal%2C%20Chennai%2C%20Tamil%20Nadu%20600032&query_place_id=ChIJY6nRjTJnUjoRbtYa6UL2qOE"
phone: "+91 82483 51538"
hours: "Tue-Sun 11:00 AM-10:00 PM (Fri late); Mon closed"
google_rating: "5.0 (124 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "Board games, LEGO sets and jigsaws in pristine condition, with staff who can teach heavy euros like Brass: Birmingham. Formerly The Board Game Castle."
notes: "Editor: merged with The Board Game Castle (id the-board-game-castle) on 26 Nov 2026 after a Chennai reader said the cafe was renamed and the database had both entries. The old Board Game Castle phone +91 82483 51538 matches this Nexus Towers, Ekkatuthangal listing. The dropped slug 301s here. No current official Instagram was confirmed."
```

<a id="dices-and-drama"></a>
### Dices And Drama

A cosy Kilpauk cafe with a huge game collection, rules taught at the table and a veg food menu.

```yaml
id: "dices-and-drama"
name: "Dices And Drama"
category: "Board game cafe"
city: "Chennai (Kilpauk)"
state: "Tamil Nadu"
address: "4/21, Manickeswari Rd, near Toni & Guy, Kilpauk, Chennai, Tamil Nadu 600010"
latitude: "13.0815088"
longitude: "80.2441891"
google_place_id: "ChIJIW4IM5dnUjoRfBzzGR-zlKY"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Dices%20And%20Drama%2C%204/21%2C%20Manickeswari%20Rd%2C%20near%20Toni%20%26%20Guy%2C%20Kilpauk%2C%20Chennai%2C%20Tamil%20Nadu%20600010&query_place_id=ChIJIW4IM5dnUjoRfBzzGR-zlKY"
phone: "+91 98845 20299"
hours: "Mon-Fri 11:00 AM-10:30 PM; Sat-Sun 11:00 AM-11:00 PM"
google_rating: "4.7 (622 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A cosy Kilpauk cafe with a huge game collection, rules taught at the table and a veg food menu."
notes: ""
```

<a id="funwings"></a>
### FunWings

A child-friendly board games and puzzle gallery for families, also used for kids' parties and parenting workshops.

```yaml
id: "funwings"
name: "FunWings"
category: "Puzzle & board game cafe"
city: "Chennai (Kotturpuram)"
state: "Tamil Nadu"
address: "32, 1st Floor, Ponniamman Koil St, above Indian Bank, Kotturpuram, Chennai, Tamil Nadu 600085"
latitude: "13.0175364"
longitude: "80.2419452"
google_place_id: "ChIJl0LIY_9nUjoR-EbGrLfAK-k"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=FunWings%2C%2032%2C%201st%20Floor%2C%20Ponniamman%20Koil%20St%2C%20above%20Indian%20Bank%2C%20Kotturpuram%2C%20Chennai%2C%20Tamil%20Nadu%20600085&query_place_id=ChIJl0LIY_9nUjoR-EbGrLfAK-k"
phone: "+91 63851 51360"
hours: "Tue-Sun 3:00-7:00 PM; Mon closed"
google_rating: "5.0 (24 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A child-friendly board games and puzzle gallery for families, also used for kids' parties and parenting workshops."
notes: "Short hours (3-7 PM)."
```

<a id="boardgame-haven"></a>
### Boardgame Haven

A calm, wood-toned board game cafe with a bookshelf, no loud music, and a collection good enough to host Chennai Chess Club meetups.

```yaml
id: "boardgame-haven"
name: "Boardgame Haven"
category: "Board game cafe"
city: "Chennai (Madipakkam)"
state: "Tamil Nadu"
address: "4, Venkatnarayana St, Puzhuthivakkam, Madipakkam, Chennai, Tamil Nadu 600091"
latitude: "12.9779962"
longitude: "80.1941354"
google_place_id: "ChIJD8YHExFdUjoRscCazNNLcZE"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Boardgame%20Haven%2C%204%2C%20Venkatnarayana%20St%2C%20Puzhuthivakkam%2C%20Madipakkam%2C%20Chennai%2C%20Tamil%20Nadu%20600091&query_place_id=ChIJD8YHExFdUjoRscCazNNLcZE"
phone: "+91 76958 36018"
hours: "Mon-Thu 3:00-10:00 PM; Fri-Sun 11:00 AM-10:00 PM"
google_rating: "4.8 (209 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A calm, wood-toned board game cafe with a bookshelf, no loud music, and a collection good enough to host Chennai Chess Club meetups."
notes: ""
```

<a id="aerostressbuster"></a>
### AeroStressBuster

A homely, family-style space with board games, a game master, healthy home-made snacks and the occasional dance lesson.

```yaml
id: "aerostressbuster"
name: "AeroStressBuster"
category: "Board game club / lounge"
city: "Chennai (Manapakkam)"
state: "Tamil Nadu"
address: "No. 70/1, Yashika Building, Manapakkam Main Rd, Manapakkam, Chennai, Tamil Nadu 600125"
latitude: "13.0166877"
longitude: "80.177578"
google_place_id: "ChIJHb_zgMRhUjoRUWPaNqRLcho"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=AeroStressBuster%2C%20No.%2070/1%2C%20Yashika%20Building%2C%20Manapakkam%20Main%20Rd%2C%20Manapakkam%2C%20Chennai%2C%20Tamil%20Nadu%20600125&query_place_id=ChIJHb_zgMRhUjoRUWPaNqRLcho"
phone: "+91 93806 49288"
hours: "Daily 10:30 AM-10:00 PM"
google_rating: "5.0 (9 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: "Neetu (host, per Google reviews)"
blurb: "A homely, family-style space with board games, a game master, healthy home-made snacks and the occasional dance lesson."
notes: ""
```

<a id="meeple-cafe-board-games-good-vibes"></a>
### Meeple Cafe - Board Games & Good Vibes

A quiet neighbourhood board game cafe in Mogappair with puzzles for kids and games for all ages.

```yaml
id: "meeple-cafe-board-games-good-vibes"
name: "Meeple Cafe - Board Games & Good Vibes"
category: "Board game cafe"
city: "Chennai (Mogappair)"
state: "Tamil Nadu"
address: "162, Mohanram Nagar, Mogappair, Chennai, Tamil Nadu 600037"
latitude: "13.0850271"
longitude: "80.1773513"
google_place_id: "ChIJQdtKlg5jUjoRHIP8_M_H_is"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Meeple%20Cafe%20-%20Board%20Games%20%26%20Good%20Vibes%2C%20162%2C%20Mohanram%20Nagar%2C%20Mogappair%2C%20Chennai%2C%20Tamil%20Nadu%20600037&query_place_id=ChIJQdtKlg5jUjoRHIP8_M_H_is"
phone: "+91 91500 92233"
hours: "Tue-Sun 12:30-10:00/10:30 PM; Mon closed"
google_rating: "4.8 (80 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A quiet neighbourhood board game cafe in Mogappair with puzzles for kids and games for all ages."
notes: ""
```

<a id="the-board-room-mylapore"></a>
### The Board Room (Mylapore)

The flagship of Chennai's biggest board game cafe chain: 700+ games, a veg and vegan menu with 30+ teas, and a separate work floor.

```yaml
id: "the-board-room-mylapore"
name: "The Board Room (Mylapore)"
category: "Board game cafe"
city: "Chennai (Mylapore)"
state: "Tamil Nadu"
address: "3, Bheema Sena Garden St, Rangaiah Garden, Mylapore, Chennai, Tamil Nadu 600004"
latitude: "13.042625699999999"
longitude: "80.2675048"
google_place_id: "ChIJx-cBWhBnUjoRMHc3cx4q02k"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=The%20Board%20Room%20%28Mylapore%29%2C%203%2C%20Bheema%20Sena%20Garden%20St%2C%20Rangaiah%20Garden%2C%20Mylapore%2C%20Chennai%2C%20Tamil%20Nadu%20600004&query_place_id=ChIJx-cBWhBnUjoRMHc3cx4q02k"
phone: "+91 93610 51942"
hours: "Monday: 11:00 AM - 10:00 PM; Tuesday: 11:00 AM - 10:00 PM; Wednesday: 11:00 AM - 10:00 PM; Thursday: 11:00 AM - 10:00 PM; Friday: 11:00 AM - 10:00 PM; Saturday: 11:00 AM - 10:00 PM; Sunday: 11:00 AM - 10:00 PM"
google_rating: "4.6 (2509 reviews)"
website: "https://theboardroomindia.com/"
instagram: ""
icon_url: "https://www.google.com/s2/favicons?domain=theboardroomindia.com&sz=128"
hero_image_url: "https://framerusercontent.com/assets/CUEsTYx1LggT4LUUwoYDVKmp68.png"
founder_or_owner: "Sriram Mahalingam, Varun and Shravan (co-founders, The South First / Enidhi)"
blurb: "The flagship of Chennai's biggest board game cafe chain: 700+ games, a veg and vegan menu with 30+ teas, and a separate work floor."
notes: ""
```

<a id="trickster-boardgames-and-ps5-cafe"></a>
### Trickster Boardgames and PS5 Cafe

A Loki-themed cafe with board games, puzzles, PS5 and a car simulator, open till midnight.

```yaml
id: "trickster-boardgames-and-ps5-cafe"
name: "Trickster Boardgames and PS5 Cafe"
category: "Hybrid (board games + video games / pool / arcade)"
city: "Chennai (Navalur, OMR)"
state: "Tamil Nadu"
address: "Shop 2b, Second Floor, The Storez, Rajiv Gandhi Salai (OMR), Navalur, Tamil Nadu 600130"
latitude: "12.8475625"
longitude: "80.2263125"
google_place_id: "ChIJJZQPdwBbUjoRxctses2L4ck"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Trickster%20Boardgames%20and%20PS5%20Cafe%2C%20Shop%202b%2C%20Second%20Floor%2C%20The%20Storez%2C%20Rajiv%20Gandhi%20Salai%20%28OMR%29%2C%20Navalur%2C%20Tamil%20Nadu%20600130&query_place_id=ChIJJZQPdwBbUjoRxctses2L4ck"
phone: "+91 63810 92837"
hours: "Mon-Fri 1:00 PM-12:00 AM; Sat-Sun 11:00 AM-12:00 AM"
google_rating: "4.9 (161 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A Loki-themed cafe with board games, puzzles, PS5 and a car simulator, open till midnight."
notes: ""
```

<a id="the-chamber-of-board-games"></a>
### The Chamber Of Board Games

A games corner in Vivira Mall's food court on OMR, with board games and puzzles and food ordered from the court.

```yaml
id: "the-chamber-of-board-games"
name: "The Chamber Of Board Games"
category: "Board game cafe"
city: "Chennai (Navalur, Vivira Mall)"
state: "Tamil Nadu"
address: "Shop 10, 4th Floor, Vivira Mall Food Court, 33, OMR, Navalur, Chennai, Tamil Nadu 600130"
latitude: "12.850503"
longitude: "80.2261765"
google_place_id: "ChIJkVn0OCBbUjoRVIr07vJSCMo"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=The%20Chamber%20Of%20Board%20Games%2C%20Shop%2010%2C%204th%20Floor%2C%20Vivira%20Mall%20Food%20Court%2C%2033%2C%20OMR%2C%20Navalur%2C%20Chennai%2C%20Tamil%20Nadu%20600130&query_place_id=ChIJkVn0OCBbUjoRVIr07vJSCMo"
phone: ""
hours: "Daily 11:00 AM-11:00 PM"
google_rating: "5.0 (129 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A games corner in Vivira Mall's food court on OMR, with board games and puzzles and food ordered from the court."
notes: ""
```

<a id="madras-meeples"></a>
### Madras Meeples

A Porur cafe with 500+ board games for solo to large groups, plus Chikmagalur filter coffee and snacks.

```yaml
id: "madras-meeples"
name: "Madras Meeples"
category: "Board game cafe"
city: "Chennai (Porur)"
state: "Tamil Nadu"
address: "1st Floor, No 5, Krishna Nagar 1st Main Rd, Porur, Chennai, Tamil Nadu 600116"
latitude: "13.031062"
longitude: "80.1618968"
google_place_id: "ChIJLfG_cgBhUjoR0oUdBn1DG2E"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Madras%20Meeples%2C%201st%20Floor%2C%20No%205%2C%20Krishna%20Nagar%201st%20Main%20Rd%2C%20Porur%2C%20Chennai%2C%20Tamil%20Nadu%20600116&query_place_id=ChIJLfG_cgBhUjoR0oUdBn1DG2E"
phone: ""
hours: "Tue-Sun 11:00 AM-10:00 PM; Mon closed"
google_rating: "5.0 (12 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A Porur cafe with 500+ board games for solo to large groups, plus Chikmagalur filter coffee and snacks."
notes: ""
```

<a id="zolives-hobby-shop-cafe-chennai"></a>
### Zolives Hobby Shop & Cafe (Chennai)

A hobby shop and cafe with a wide game library and strong food, open round the clock Tuesday to Sunday.

```yaml
id: "zolives-hobby-shop-cafe-chennai"
name: "Zolives Hobby Shop & Cafe (Chennai)"
category: "Game store with play area"
city: "Chennai (Royapettah)"
state: "Tamil Nadu"
address: "16C/37C, Whites Rd, Peters Colony, Royapettah, Chennai, Tamil Nadu 600014"
latitude: "13.056537"
longitude: "80.2584149"
google_place_id: "ChIJ8dMXPEZnUjoRTruOk-dEmb4"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Zolives%20Hobby%20Shop%20%26%20Cafe%20%28Chennai%29%2C%2016C/37C%2C%20Whites%20Rd%2C%20Peters%20Colony%2C%20Royapettah%2C%20Chennai%2C%20Tamil%20Nadu%20600014&query_place_id=ChIJ8dMXPEZnUjoRTruOk-dEmb4"
phone: "+91 73052 41777"
hours: "Tue-Sun open 24 hours; Mon closed"
google_rating: "4.9 (15 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A hobby shop and cafe with a wide game library and strong food, open round the clock Tuesday to Sunday."
notes: ""
```

<a id="gameon-cafe"></a>
### GameOn Cafe

A T. Nagar cafe that has now closed. A Chennai reader reported this on 26 Nov 2026.

```yaml
id: "gameon-cafe"
name: "GameOn Cafe"
category: "Board game cafe"
city: "Chennai (T. Nagar)"
state: "Tamil Nadu"
address: "First Floor, 17, Radhakrishnan St, T. Nagar, Chennai, Tamil Nadu 600017"
latitude: "13.0390384"
longitude: "80.2363258"
google_place_id: "ChIJiRFCI5dnUjoR20ZMgEJARrY"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=GameOn%20Cafe%2C%20First%20Floor%2C%2017%2C%20Radhakrishnan%20St%2C%20T.%20Nagar%2C%20Chennai%2C%20Tamil%20Nadu%20600017&query_place_id=ChIJiRFCI5dnUjoR20ZMgEJARrY"
phone: "+91 78458 83738"
hours: ""
google_rating: "4.6 (860 reviews)"
website: "http://www.gameon99.com/"
instagram: ""
icon_url: "https://www.google.com/s2/favicons?domain=gameon99.com&sz=128"
hero_image_url: ""
founder_or_owner: ""
blurb: "A T. Nagar board game cafe that has now closed."
status: "closed"
notes: "Editor: marked closed on 26 Nov 2026 after a Chennai reader report. Some older aggregator listings still show it as open, and Zomato has mixed temporarily-closed and open copy. The local report was applied. Website did not resolve when checked."
```

<a id="gameopolis"></a>
### Gameopolis

A T. Nagar board game club and cafe open daily.

```yaml
id: "gameopolis"
name: "Gameopolis"
category: "Board game cafe"
city: "Chennai (T. Nagar)"
state: "Tamil Nadu"
address: "Gopathy Narayana Rd, T. Nagar, Chennai, Tamil Nadu 600017"
latitude: "13.0421494"
longitude: "80.2353122"
google_place_id: "ChIJM9eIWQBnUjoRIx6tojNt8rI"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Gameopolis%2C%20Gopathy%20Narayana%20Rd%2C%20T.%20Nagar%2C%20Chennai%2C%20Tamil%20Nadu%20600017&query_place_id=ChIJM9eIWQBnUjoRIx6tojNt8rI"
phone: "+91 7397 616 122"
hours: "Monday: 11:00 AM - 10:00 PM; Tuesday: 11:00 AM - 10:00 PM; Wednesday: 11:00 AM - 10:00 PM; Thursday: 11:00 AM - 10:00 PM; Friday: 11:00 AM - 10:00 PM; Saturday: 11:00 AM - 10:00 PM; Sunday: 11:00 AM - 10:00 PM"
google_rating: "4.8 (336 reviews)"
website: ""
instagram: "https://www.instagram.com/gameopolisindia.in"
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A T. Nagar board game club and cafe open daily."
notes: ""
```

<a id="untangle-t-nagar"></a>
### Untangle T Nagar

Untangle's T. Nagar branch with hundreds of board games, jigsaws and LEGO, popular for kids' birthdays.

```yaml
id: "untangle-t-nagar"
name: "Untangle T Nagar"
category: "Puzzle & board game cafe"
city: "Chennai (T. Nagar)"
state: "Tamil Nadu"
address: "3rd floor, GRN Bridgeport Apartment, 29/12, Burkit Rd, T. Nagar, Chennai, Tamil Nadu 600017"
latitude: "13.034269"
longitude: "80.2350359"
google_place_id: "ChIJEa_FCpNnUjoR3m5E7zenIis"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Untangle%20T%20Nagar%2C%203rd%20floor%2C%20GRN%20Bridgeport%20Apartment%2C%2029/12%2C%20Burkit%20Rd%2C%20T.%20Nagar%2C%20Chennai%2C%20Tamil%20Nadu%20600017&query_place_id=ChIJEa_FCpNnUjoR3m5E7zenIis"
phone: "+91 86678 01292"
hours: "Wed-Mon 11:00 AM-10:00 PM; Tue closed"
google_rating: "4.9 (552 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: "Senthilnathan C and Subhatra Priyadarshini (co-founders)"
blurb: "Untangle's T. Nagar branch with hundreds of board games, jigsaws and LEGO, popular for kids' birthdays."
notes: ""
```

<a id="untangle-teynampet"></a>
### Untangle Teynampet

Chennai's first puzzle lounge (opened Feb 2020): about 1200 jigsaws and logic puzzles plus 400 board games, an in-house mini cafe, and very family-friendly.

```yaml
id: "untangle-teynampet"
name: "Untangle Teynampet"
category: "Puzzle & board game cafe"
city: "Chennai (Teynampet)"
state: "Tamil Nadu"
address: "No.2, Ground Floor, KB Dasan Rd, opp. HDFC Bank, Teynampet, Chennai, Tamil Nadu 600018"
latitude: "13.0352298"
longitude: "80.2538538"
google_place_id: "ChIJLbd9GllnUjoRjgKS3Ebg61g"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Untangle%20Teynampet%2C%20No.2%2C%20Ground%20Floor%2C%20KB%20Dasan%20Rd%2C%20opp.%20HDFC%20Bank%2C%20Teynampet%2C%20Chennai%2C%20Tamil%20Nadu%20600018&query_place_id=ChIJLbd9GllnUjoRjgKS3Ebg61g"
phone: "+91 98406 73880"
hours: "Tue-Sun 11:00 AM-10:00 PM; Mon closed"
google_rating: "4.9 (1582 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: "Senthilnathan C and Subhatra Priyadarshini (co-founders, The News Minute / GoTN)"
blurb: "Chennai's first puzzle lounge (opened Feb 2020): about 1200 jigsaws and logic puzzles plus 400 board games, an in-house mini cafe, and very family-friendly."
notes: "Reported Rs 250 per person for 2 hours (Google reviews / GoTN)."
```

<a id="play-bae-cafe-thoraipakkam"></a>
### Play Bae Cafe (Thoraipakkam)

Play Bae's OMR branch: a European-leaning cafe menu with board games on the side.

```yaml
id: "play-bae-cafe-thoraipakkam"
name: "Play Bae Cafe (Thoraipakkam)"
category: "Cafe with a board game library"
city: "Chennai (Thoraipakkam)"
state: "Tamil Nadu"
address: "48/49, Sai Nagar 1st Main Rd, Sri Sai Nagar, Thoraipakkam, Chennai, Tamil Nadu 600097"
latitude: "12.950598"
longitude: "80.23668529999999"
google_place_id: "ChIJGSQT5GddUjoRO_yhDqm6xWQ"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Play%20Bae%20Cafe%20%28Thoraipakkam%29%2C%2048/49%2C%20Sai%20Nagar%201st%20Main%20Rd%2C%20Sri%20Sai%20Nagar%2C%20Thoraipakkam%2C%20Chennai%2C%20Tamil%20Nadu%20600097&query_place_id=ChIJGSQT5GddUjoRO_yhDqm6xWQ"
phone: "+91 73389 98726"
hours: "Monday: 11:00 AM - 11:00 PM; Tuesday: 11:00 AM - 11:00 PM; Wednesday: 11:00 AM - 11:00 PM; Thursday: 11:00 AM - 11:00 PM; Friday: 11:00 AM - 11:00 PM; Saturday: 11:00 AM - 11:00 PM; Sunday: 11:00 AM - 11:00 PM"
google_rating: "4.6 (1586 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "Play Bae's OMR branch: a European-leaning cafe menu with board games on the side."
notes: ""
```

<a id="untangle-thoraipakkam"></a>
### Untangle Thoraipakkam

Untangle's OMR-side branch on 200 Feet Radial Road with board games, puzzles and short eats.

```yaml
id: "untangle-thoraipakkam"
name: "Untangle Thoraipakkam"
category: "Puzzle & board game cafe"
city: "Chennai (Thoraipakkam)"
state: "Tamil Nadu"
address: "2nd floor, 30/3D, 200 Feet Radial Rd, Thoraipakkam, Chennai, Tamil Nadu 600097"
latitude: "12.9500382"
longitude: "80.2362012"
google_place_id: "ChIJhdApEgBdUjoRHM0F0vVqEgU"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Untangle%20Thoraipakkam%2C%202nd%20floor%2C%2030/3D%2C%20200%20Feet%20Radial%20Rd%2C%20Thoraipakkam%2C%20Chennai%2C%20Tamil%20Nadu%20600097&query_place_id=ChIJhdApEgBdUjoRHM0F0vVqEgU"
phone: "+91 98401 83880"
hours: "Tue-Sun 11:00 AM-10:00 PM; Mon closed"
google_rating: "4.9 (515 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: "Senthilnathan C and Subhatra Priyadarshini (co-founders)"
blurb: "Untangle's OMR-side branch on 200 Feet Radial Road with board games, puzzles and short eats."
notes: ""
```

<a id="gamesync"></a>
### Gamesync

A high-energy Velachery board game cafe where staff suggest games by group size and teach patiently.

```yaml
id: "gamesync"
name: "Gamesync"
category: "Board game cafe"
city: "Chennai (Velachery)"
state: "Tamil Nadu"
address: "3rd Floor, Natesh Apartment, 100 Feet Rd, Venkateswara Nagar, Velachery, Chennai, Tamil Nadu 600042"
latitude: "12.9808328"
longitude: "80.2176072"
google_place_id: "ChIJ7feDNwldUjoRa_gKuGKxokQ"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Gamesync%2C%203rd%20Floor%2C%20Natesh%20Apartment%2C%20100%20Feet%20Rd%2C%20Venkateswara%20Nagar%2C%20Velachery%2C%20Chennai%2C%20Tamil%20Nadu%20600042&query_place_id=ChIJ7feDNwldUjoRa_gKuGKxokQ"
phone: "+91 81110 48484"
hours: "Mon-Fri 1:00-10:00 PM; Sat-Sun 11:00 AM-10:00 PM"
google_rating: "4.9 (479 reviews)"
website: ""
instagram: "https://www.instagram.com/gamesync_official"
icon_url: "https://meeple.in/uploads/logos/d223b4b0-293d-4807-aabc-2a98cb365438.png"
hero_image_url: ""
founder_or_owner: ""
blurb: "A high-energy Velachery board game cafe where staff suggest games by group size and teach patiently."
notes: ""
```

<a id="the-board-room-pvr-inox-phoenix-velachery"></a>
### The Board Room @ PVR INOX (Phoenix Velachery)

The Phoenix MarketCity (PVR INOX) branch in Velachery has closed. A Chennai reader reported this on 26 Nov 2026. This is not The Board Room in Mylapore, which is still open.

```yaml
id: "the-board-room-pvr-inox-phoenix-velachery"
name: "The Board Room @ PVR INOX (Phoenix Velachery)"
category: "Board game cafe"
city: "Chennai (Velachery)"
state: "Tamil Nadu"
address: "2nd Floor, Phoenix Market City, 142, Velachery Main Rd, Velachery, Chennai, Tamil Nadu 600042"
latitude: "12.9908438"
longitude: "80.2167811"
google_place_id: "ChIJ-TJxW8hnUjoRyTT8lujn_mc"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=The%20Board%20Room%20%40%20PVR%20INOX%20%28Phoenix%20Velachery%29%2C%202nd%20Floor%2C%20Phoenix%20Market%20City%2C%20142%2C%20Velachery%20Main%20Rd%2C%20Velachery%2C%20Chennai%2C%20Tamil%20Nadu%20600042&query_place_id=ChIJ-TJxW8hnUjoRyTT8lujn_mc"
phone: "+91 89259 10403"
hours: ""
google_rating: "3.7 (6 reviews)"
website: "https://theboardroomindia.com/"
instagram: ""
icon_url: "https://www.google.com/s2/favicons?domain=theboardroomindia.com&sz=128"
hero_image_url: ""
founder_or_owner: ""
blurb: "The Board Room branch inside the PVR INOX level of Phoenix MarketCity, Velachery, which has now closed."
status: "closed"
notes: "Editor: marked closed on 26 Nov 2026 after a Chennai reader report, which matches an earlier Google review saying this branch was permanently closed. Some older aggregator listings still show it as open. This is not The Board Room (Mylapore), which stays open and featured."
```

<a id="play-theory-the-entertainment-cafe"></a>
### Play Theory - The Entertainment Cafe

Board games plus play activities, a private party hall and strangers' meetups, popular with families.

```yaml
id: "play-theory-the-entertainment-cafe"
name: "Play Theory - The Entertainment Cafe"
category: "Board game cafe"
city: "Coimbatore (Avinashi Road)"
state: "Tamil Nadu"
address: "Lakshmi Plaza, 1089, Avinashi Rd, Coimbatore, Tamil Nadu 641037"
latitude: "11.0125164"
longitude: "76.9849639"
google_place_id: "ChIJnfdxLJVXqDsRVgELKtF1GjA"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Play%20Theory%20-%20The%20Entertainment%20Cafe%2C%20Lakshmi%20Plaza%2C%201089%2C%20Avinashi%20Rd%2C%20Coimbatore%2C%20Tamil%20Nadu%20641037&query_place_id=ChIJnfdxLJVXqDsRVgELKtF1GjA"
phone: "+91 96294 44300"
hours: "Tue-Sun 11:00 AM-9:30/10:00 PM; Mon closed"
google_rating: "4.9 (285 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "Board games plus play activities, a private party hall and strangers' meetups, popular with families."
notes: ""
```

<a id="board-games-hub"></a>
### Board Games Hub

1000+ games from around the world, including a notable Tamil board game collection, with a cafe inside. The owner was inspired by Chennai's The Board Room.

```yaml
id: "board-games-hub"
name: "Board Games Hub"
category: "Board game cafe"
city: "Coimbatore (Saibaba Colony)"
state: "Tamil Nadu"
address: "289-290, Alagesan Rd, Jawahar Nagar, Saibaba Colony, Coimbatore, Tamil Nadu 641011"
latitude: "11.022957"
longitude: "76.9453115"
google_place_id: "ChIJO9urBwZZqDsRo63TnqvwSok"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Board%20Games%20Hub%2C%20289-290%2C%20Alagesan%20Rd%2C%20Jawahar%20Nagar%2C%20Saibaba%20Colony%2C%20Coimbatore%2C%20Tamil%20Nadu%20641011&query_place_id=ChIJO9urBwZZqDsRo63TnqvwSok"
phone: "+91 75795 27579"
hours: "Tue-Fri 11:00 AM-9:30 PM; Sat-Sun 10:30 AM-10:00 PM; Mon 12:00-6:00 PM"
google_rating: "4.9 (471 reviews)"
website: "http://www.boardgameshub.in/"
instagram: ""
icon_url: "https://fplogoimages.withfloats.com/actual/647846530f798400014cc3ae.jpeg"
hero_image_url: ""
founder_or_owner: "Prakash Nagalingam (founder, The Hindu)"
blurb: "1000+ games from around the world, including a notable Tamil board game collection, with a cafe inside. The owner was inspired by Chennai's The Board Room."
notes: ""
```

<a id="coimbatore-boardgame-house"></a>
### Coimbatore Boardgame House

A friendly Saravanampatti games cafe with board games, jigsaw puzzles and good-value food.

```yaml
id: "coimbatore-boardgame-house"
name: "Coimbatore Boardgame House"
category: "Board game cafe"
city: "Coimbatore (Saravanampatti)"
state: "Tamil Nadu"
address: "No. 26A, Ramakrishnapuram, Saravanampatti, Coimbatore, Tamil Nadu 641035"
latitude: "11.0542845"
longitude: "76.9908322"
google_place_id: "ChIJn9KN8fxZqDsRJFbywkAYyRo"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Coimbatore%20Boardgame%20House%2C%20No.%2026A%2C%20Ramakrishnapuram%2C%20Saravanampatti%2C%20Coimbatore%2C%20Tamil%20Nadu%20641035&query_place_id=ChIJn9KN8fxZqDsRJFbywkAYyRo"
phone: "+91 86108 28831"
hours: "Daily 11:00 AM-10:00 PM (Sun till 11)"
google_rating: "4.8 (118 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A friendly Saravanampatti games cafe with board games, jigsaw puzzles and good-value food."
notes: ""
```

<a id="the-boardway-game-cafe"></a>
### The BoardWay Game Cafe

Erode's board game cafe with 500+ imported games and a separate 8-ball pool room.

```yaml
id: "the-boardway-game-cafe"
name: "The BoardWay Game Cafe"
category: "Board game cafe"
city: "Erode"
state: "Tamil Nadu"
address: "10/1, Thasildhar Garden, Vairapalayam, Erode, Tamil Nadu 638003"
latitude: "11.3608515"
longitude: "77.7145232"
google_place_id: "ChIJm7aB-iRpqTsRn_LA8iP3YLE"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=The%20BoardWay%20Game%20Cafe%2C%2010/1%2C%20Thasildhar%20Garden%2C%20Vairapalayam%2C%20Erode%2C%20Tamil%20Nadu%20638003&query_place_id=ChIJm7aB-iRpqTsRn_LA8iP3YLE"
phone: "+91 70109 81219"
hours: "Mon-Fri 11:00 AM-7:00 PM; Sat-Sun 11:00 AM-9:00 PM"
google_rating: "5.0 (24 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "Erode's board game cafe with 500+ imported games and a separate 8-ball pool room."
notes: ""
```

<a id="the-delta-board-game-hub"></a>
### The Delta Board Game Hub

A weekend board game meetup space in Kumbakonam (Saturday and Sunday afternoons).

```yaml
id: "the-delta-board-game-hub"
name: "The Delta Board Game Hub"
category: "Board game club / lounge"
city: "Kumbakonam"
state: "Tamil Nadu"
address: "3rd St, Anna Nagar, Kumbakonam, Tamil Nadu 612001"
latitude: "10.967938"
longitude: "79.3894771"
google_place_id: "ChIJHVsqOHszVToR8_fU_t1LGEI"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=The%20Delta%20Board%20Game%20Hub%2C%203rd%20St%2C%20Anna%20Nagar%2C%20Kumbakonam%2C%20Tamil%20Nadu%20612001&query_place_id=ChIJHVsqOHszVToR8_fU_t1LGEI"
phone: "+91 97797 90538"
hours: "Sat-Sun 2:00-7:30 PM (weekend meetups)"
google_rating: ""
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A weekend board game meetup space in Kumbakonam (Saturday and Sunday afternoons)."
notes: ""
```

<a id="on-board"></a>
### On Board

Vellore's first board game cafe: unlimited games, eat-play-repeat, popular for birthday parties.

```yaml
id: "on-board"
name: "On Board"
category: "Board game cafe"
city: "Vellore (Gandhi Nagar)"
state: "Tamil Nadu"
address: "6B, 1st East Main Rd, near Cream World, Gandhi Nagar, Vellore, Tamil Nadu 632006"
latitude: "12.9476871"
longitude: "79.1372828"
google_place_id: "ChIJHflfky1HrTsRMHJ1o49Px1c"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=On%20Board%2C%206B%2C%201st%20East%20Main%20Rd%2C%20near%20Cream%20World%2C%20Gandhi%20Nagar%2C%20Vellore%2C%20Tamil%20Nadu%20632006&query_place_id=ChIJHflfky1HrTsRMHJ1o49Px1c"
phone: "+91 70923 45666"
hours: "Mon-Thu 11:00 AM-10:00 PM; Fri-Sun 11:00 AM-11:00 PM"
google_rating: "4.9 (328 reviews)"
website: ""
instagram: "https://www.instagram.com/onboardindia"
icon_url: "https://meeple.in/uploads/logos/a05f0d0c-523a-402b-b99d-e6efa79a44f3.jpg"
hero_image_url: ""
founder_or_owner: ""
blurb: "Vellore's first board game cafe: unlimited games, eat-play-repeat, popular for birthday parties."
notes: ""
```

<a id="the-board-room-vellore"></a>
### The Board Room Vellore

A Board Room franchise across from VIT, serving students with hourly play, pizzas, waffles and shakes.

```yaml
id: "the-board-room-vellore"
name: "The Board Room Vellore"
category: "Board game cafe"
city: "Vellore (Katpadi, opp. VIT)"
state: "Tamil Nadu"
address: "386/1A3, 3rd Rd, opp. VIT Agri Clinic, Vaibhav Nagar, Katpadi, Vellore, Tamil Nadu 632014"
latitude: "12.9664329"
longitude: "79.1620386"
google_place_id: "ChIJ7TN8wZpHrTsRaDsihm9eMok"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=The%20Board%20Room%20Vellore%2C%20386/1A3%2C%203rd%20Rd%2C%20opp.%20VIT%20Agri%20Clinic%2C%20Vaibhav%20Nagar%2C%20Katpadi%2C%20Vellore%2C%20Tamil%20Nadu%20632014&query_place_id=ChIJ7TN8wZpHrTsRaDsihm9eMok"
phone: "+91 90920 85551"
hours: "Mon-Fri 10:00 AM-10:00 PM; Sat-Sun 10:00 AM-11:00 PM"
google_rating: "4.9 (99 reviews)"
website: "https://theboardroomindia.com/"
instagram: ""
icon_url: "https://www.google.com/s2/favicons?domain=theboardroomindia.com&sz=128"
hero_image_url: ""
founder_or_owner: ""
blurb: "A Board Room franchise across from VIT, serving students with hourly play, pizzas, waffles and shakes."
notes: ""
```

<a id="zolives-hobby-shop-cafe-vellore"></a>
### Zolives Hobby Shop & Cafe (Vellore)

Zolives' Vellore outlet opposite VIT with board games, puzzles, Beyblades and a strong food menu.

```yaml
id: "zolives-hobby-shop-cafe-vellore"
name: "Zolives Hobby Shop & Cafe (Vellore)"
category: "Game store with play area"
city: "Vellore (Katpadi, opp. VIT)"
state: "Tamil Nadu"
address: "568/1A, Vellore-Chennai Rd, opp. VIT University, Katpadi, Vellore, Tamil Nadu 632014"
latitude: "12.9674947"
longitude: "79.1572512"
google_place_id: "ChIJqRs_JvBHrTsRGl5TwWKuAd8"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Zolives%20Hobby%20Shop%20%26%20Cafe%20%28Vellore%29%2C%20568/1A%2C%20Vellore-Chennai%20Rd%2C%20opp.%20VIT%20University%2C%20Katpadi%2C%20Vellore%2C%20Tamil%20Nadu%20632014&query_place_id=ChIJqRs_JvBHrTsRGl5TwWKuAd8"
phone: "+91 93442 99134"
hours: "Tue-Sun 1:00-10:00 PM; Mon closed"
google_rating: "4.8 (18 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "Zolives' Vellore outlet opposite VIT with board games, puzzles, Beyblades and a strong food menu."
notes: ""
```

<a id="hall-of-games-coimbatore"></a>
### Hall of Games

A fourth-floor board game cafe with 266+ games across 15 categories, snacks and a lively game-night crowd.

```yaml
id: "hall-of-games-coimbatore"
name: "Hall of Games"
category: "Board game cafe"
city: "Coimbatore (Puliakulam Road)"
state: "Tamil Nadu"
address: "4th Floor, Puliakulam Rd, near Meena Estate, Chinna Ayyavu Thevar Layout, Coimbatore, Tamil Nadu 641028"
latitude: "11.006667"
longitude: "76.9976598"
google_place_id: "ChIJZ-9KoMJZqDsREebWrTJUCF8"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Hall%20of%20Games%2C%204th%20Floor%2C%20Puliakulam%20Rd%2C%20near%20Meena%20Estate%2C%20Chinna%20Ayyavu%20Thevar%20Layout%2C%20Coimbatore%2C%20Tamil%20Nadu%20641028&query_place_id=ChIJZ-9KoMJZqDsREebWrTJUCF8"
phone: "+91 75300 12299"
hours: "Mon-Thu 11:00 AM-10:00 PM; Fri-Sat 11:00 AM-12:00 AM; Sun 10:00 AM-9:00 PM"
google_rating: "4.9 (355 reviews)"
website: "https://www.hallofgamescbe.com/"
instagram: "https://www.instagram.com/hallofgames_cbe/"
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A fourth-floor board game cafe with 266+ games across 15 categories, snacks and a lively game-night crowd."
notes: ""
```

<a id="zuzu-board-game-cafe"></a>
### Zuzu Board Game Cafe

A newly opened Madurai board game cafe with classic and strategy games alongside food.

```yaml
id: "zuzu-board-game-cafe"
name: "Zuzu Board Game Cafe"
category: "Board game cafe"
city: "Madurai (Chinna Chokikulam)"
state: "Tamil Nadu"
address: "28, Sarojini St, Chinna Chokikulam, Madurai, Tamil Nadu 625002"
latitude: "9.9370244"
longitude: "78.1330146"
google_place_id: "ChIJO67zKFbFADsRHjNRmGuLHAA"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Zuzu%20Board%20Game%20Cafe%2C%2028%2C%20Sarojini%20St%2C%20Chinna%20Chokikulam%2C%20Madurai%2C%20Tamil%20Nadu%20625002&query_place_id=ChIJO67zKFbFADsRHjNRmGuLHAA"
phone: "+91 93456 52032"
hours: ""
google_rating: "4.9 (29 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A newly opened Madurai board game cafe with classic and strategy games alongside food."
notes: "Opened in 2026, so there are only a few reviews so far."
```

<a id="the-unbored-cafe"></a>
### The Unbored Cafe

A T. Nagar board game cafe with 150+ games, in-house food and a co-working space.

```yaml
id: "the-unbored-cafe"
name: "The Unbored Cafe"
category: "Board game cafe"
city: "Chennai (T. Nagar)"
state: "Tamil Nadu"
address: "3rd Floor, Mahbubani Towers, 18/18 Dr B.N. Reddy Rd, T. Nagar, Chennai, Tamil Nadu 600017"
latitude: "13.0457588"
longitude: "80.2450326"
google_place_id: "ChIJhaGjD8pnUjoRf158Uh8qDNQ"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=The%20Unbored%20Cafe%2C%203rd%20Floor%2C%20Mahbubani%20Towers%2C%2018/18%20Dr%20B.N.%20Reddy%20Rd%2C%20T.%20Nagar%2C%20Chennai%2C%20Tamil%20Nadu%20600017&query_place_id=ChIJhaGjD8pnUjoRf158Uh8qDNQ"
phone: "+91 94455 70354"
hours: "Daily 11:00 AM-10:00 PM"
google_rating: "4.9 (36 reviews)"
website: "https://unbored.cafe/"
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A T. Nagar board game cafe with 150+ games, in-house food and a co-working space."
notes: "Board gaming is Rs 120 per person for 1 hour or Rs 220 for 2 hours on weekdays; Rs 150 and Rs 250 on weekends (official site)."
```

## Puducherry

<a id="cantos-social-house"></a>
### Cantos Social House

A calm, minimal social house above Kailash Parbat with an impressive board game collection, art activities and warm hosts.

```yaml
id: "cantos-social-house"
name: "Cantos Social House"
category: "Board game club / lounge"
city: "Puducherry (Heritage Town)"
state: "Puducherry"
address: "4th Floor, above Kailash Parbat, 16 Mission St & Montorsier St junction, Heritage Town, Puducherry 605001"
latitude: "11.9305106"
longitude: "79.8303274"
google_place_id: "ChIJlyJodtVjUzoRFU7Gcfgz3qM"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Cantos%20Social%20House%2C%204th%20Floor%2C%20above%20Kailash%20Parbat%2C%2016%20Mission%20St%20%26%20Montorsier%20St%20junction%2C%20Heritage%20Town%2C%20Puducherry%20605001&query_place_id=ChIJlyJodtVjUzoRFU7Gcfgz3qM"
phone: "+91 95140 95040"
hours: "Mon-Fri 5:30-10:30 PM; Sat-Sun 12:00-11:00 PM"
google_rating: "4.9 (28 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: "Anton and Candice (hosts, per Google reviews)"
blurb: "A calm, minimal social house above Kailash Parbat with an impressive board game collection, art activities and warm hosts."
notes: ""
```

<a id="board-gamers-cafe-lawspet"></a>
### Board Gamer's Cafe

A first-floor board game cafe on East Coast Road in Lawspet, open Tuesday to Sunday.

```yaml
id: "board-gamers-cafe-lawspet"
name: "Board Gamer's Cafe"
category: "Board game cafe"
city: "Puducherry (Lawspet, ECR)"
state: "Puducherry"
address: "First Floor, No 6, ECR, East Coast Rd, Lawspet, Puducherry 605008"
latitude: "11.9546335"
longitude: "79.8220848"
google_place_id: "ChIJ-yb1V6dhUzoRG1AgF3hX0zA"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Board%20Gamer%27s%20Cafe%2C%20First%20Floor%2C%20No%206%2C%20ECR%2C%20East%20Coast%20Rd%2C%20Lawspet%2C%20Puducherry%20605008&query_place_id=ChIJ-yb1V6dhUzoRG1AgF3hX0zA"
phone: "+91 84389 16191"
hours: "Tue-Sun 11:00 AM-10:00 PM; Mon closed"
google_rating: "4.8 (78 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A first-floor board game cafe on East Coast Road in Lawspet, open Tuesday to Sunday."
notes: ""
```

<a id="level3-cafe-by-amity"></a>
### Level3 Cafe by Amity

A third-floor sports cafe with a Board Games House of 100+ games, plus pool and card games.

```yaml
id: "level3-cafe-by-amity"
name: "Level3 Cafe by Amity"
category: "Hybrid (board games + video games / pool / arcade)"
city: "Puducherry (Heritage Town)"
state: "Puducherry"
address: "3rd Floor, 18, 45 Ft Rd, Vallalar Salai Rd, Puducherry 605011"
latitude: "11.9412636"
longitude: "79.8253454"
google_place_id: "ChIJ5WoiRyFhUzoR-PPWkLRSFTQ"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Level3%20Cafe%20by%20Amity%2C%203rd%20Floor%2C%2018%2C%2045%20Ft%20Rd%2C%20Vallalar%20Salai%20Rd%2C%20Puducherry%20605011&query_place_id=ChIJ5WoiRyFhUzoR-PPWkLRSFTQ"
phone: "+91 63827 65446"
hours: ""
google_rating: "4.9 (503 reviews)"
website: "https://amityskybistroandnightlife.theexperiences.co.in/"
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A third-floor sports cafe with a Board Games House of 100+ games, plus pool and card games."
notes: "Part of Amity Sky Bistro and Nightlife. Entry was listed at Rs 149 on District."
```

## Kerala

<a id="cubecountry"></a>
### CubeCountry

A vibey Kadavanthra cafe where staff will even join your table so game night never falls short of players.

```yaml
id: "cubecountry"
name: "CubeCountry"
category: "Board game cafe"
city: "Kochi (Kadavanthra)"
state: "Kerala"
address: "Ground Floor, Greha Five Elements, KP Vallon Rd, Kadavanthra, Kochi, Kerala 682020"
latitude: "9.9486573"
longitude: "76.3032542"
google_place_id: "ChIJiyl2eDFzCDsRB_m5K2WOzaE"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=CubeCountry%2C%20Ground%20Floor%2C%20Greha%20Five%20Elements%2C%20KP%20Vallon%20Rd%2C%20Kadavanthra%2C%20Kochi%2C%20Kerala%20682020&query_place_id=ChIJiyl2eDFzCDsRB_m5K2WOzaE"
phone: "+91 62380 77463"
hours: "Daily 9:00 AM-11:45 PM"
google_rating: "4.9 (52 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A vibey Kadavanthra cafe where staff will even join your table so game night never falls short of players."
notes: ""
```

<a id="l-dico-the-board-game-caf"></a>
### Lúdico - The Board Game Café

A Naruto-themed board game cafe near Infopark with good continental food and instructors who explain every game.

```yaml
id: "l-dico-the-board-game-caf"
name: "Lúdico - The Board Game Café"
category: "Board game cafe"
city: "Kochi (Kakkanad)"
state: "Kerala"
address: "1st Floor, GB Heights, Kusumagiri, Thekkekara, Kakkanad, Kochi, Kerala 682030"
latitude: "10.0167932"
longitude: "76.3587195"
google_place_id: "ChIJW5Ie90YNCDsR81L5beC4dZE"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=L%C3%BAdico%20-%20The%20Board%20Game%20Caf%C3%A9%2C%201st%20Floor%2C%20GB%20Heights%2C%20Kusumagiri%2C%20Thekkekara%2C%20Kakkanad%2C%20Kochi%2C%20Kerala%20682030&query_place_id=ChIJW5Ie90YNCDsR81L5beC4dZE"
phone: "+91 97783 14371"
hours: "Mon-Fri 2:00-11:00 PM; Sat-Sun 12:00-11:00 PM"
google_rating: "4.9 (71 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A Naruto-themed board game cafe near Infopark with good continental food and instructors who explain every game."
notes: ""
```

<a id="lespot-boardgame-cafe"></a>
### LeSpot Boardgame Cafe

Kochi's flagship board game cafe, with a huge game and comics collection, a dedicated Dungeons & Dragons room and a staff that lives the hobby.

```yaml
id: "lespot-boardgame-cafe"
name: "LeSpot Boardgame Cafe"
category: "Board game cafe"
city: "Kochi (Kaloor)"
state: "Kerala"
address: "1st floor, Empress Nest, 64/2098, St Francis Xavier Church Rd, Kathrikadavu, Kaloor, Kochi, Kerala 682017"
latitude: "9.9849568"
longitude: "76.2950543"
google_place_id: "ChIJ1ej9RRYNCDsRNhBZ2Ba_GIU"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=LeSpot%20Boardgame%20Cafe%2C%201st%20floor%2C%20Empress%20Nest%2C%2064/2098%2C%20St%20Francis%20Xavier%20Church%20Rd%2C%20Kathrikadavu%2C%20Kaloor%2C%20Kochi%2C%20Kerala%20682017&query_place_id=ChIJ1ej9RRYNCDsRNhBZ2Ba_GIU"
phone: "+91 62384 20460"
hours: "Daily 12:00-11:00 PM"
google_rating: "4.7 (194 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: "Nadir Hussain (founder, The South First)"
blurb: "Kochi's flagship board game cafe, with a huge game and comics collection, a dedicated Dungeons & Dragons room and a staff that lives the hobby."
notes: ""
```

<a id="pakida-board-game-cafe"></a>
### Pakida Board Game Cafe

An affordable, relaxed board game cafe opposite Technopark with a big collection and a helpful 'game boss'.

```yaml
id: "pakida-board-game-cafe"
name: "Pakida Board Game Cafe"
category: "Board game cafe"
city: "Thiruvananthapuram (Kazhakkoottam, opp. Technopark)"
state: "Kerala"
address: "opp. Technopark, Pallinada, Kazhakkoottam, Thiruvananthapuram, Kerala 695582"
latitude: "8.5549722"
longitude: "76.8763617"
google_place_id: "ChIJmSIdXAC_BTsRcTEeuzkxgEE"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Pakida%20Board%20Game%20Cafe%2C%20opp.%20Technopark%2C%20Pallinada%2C%20Kazhakkoottam%2C%20Thiruvananthapuram%2C%20Kerala%20695582&query_place_id=ChIJmSIdXAC_BTsRcTEeuzkxgEE"
phone: "+91 94975 74770"
hours: ""
google_rating: "4.8 (97 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "An affordable, relaxed board game cafe opposite Technopark with a big collection and a helpful 'game boss'."
notes: ""
```

<a id="salted-mangoes-kochi"></a>
### Salted Mangoes

A Vyttila board game club and shop with 50+ modern games and monthly meetups where hosts teach the rules.

```yaml
id: "salted-mangoes-kochi"
name: "Salted Mangoes"
category: "Board game club / lounge"
city: "Kochi (Vyttila)"
state: "Kerala"
address: "Laurel Grove, Kaniyampuzha Rd, Vyttila, Kochi, Kerala 682019"
latitude: "9.972018"
longitude: "76.3224126"
google_place_id: "ChIJvQ4GGxxzCDsR39sXhBYgWDU"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Salted%20Mangoes%2C%20Laurel%20Grove%2C%20Kaniyampuzha%20Rd%2C%20Vyttila%2C%20Kochi%2C%20Kerala%20682019&query_place_id=ChIJvQ4GGxxzCDsR39sXhBYgWDU"
phone: "+91 96562 15361"
hours: ""
google_rating: "5.0 (27 reviews)"
website: "https://www.saltedmangoes.com/"
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A Vyttila board game club and shop with 50+ modern games and monthly meetups where hosts teach the rules."
notes: "Meetups are scheduled; check the website events page before visiting."
```

## Delhi

<a id="house-of-boards"></a>
### House of Boards

A Hudson Lane board game cafe in North Campus, described by District as Delhi's first dedicated board gaming cafe, with 200+ games and game masters.

```yaml
id: "house-of-boards"
name: "House of Boards"
category: "Board game cafe"
city: "New Delhi (Hudson Lane, GTB Nagar)"
state: "Delhi"
address: "First floor, 2519, Hudson Ln, Kingsway Camp, GTB Nagar, New Delhi, Delhi, 110009"
latitude: "28.6953553"
longitude: "77.2043514"
google_place_id: "ChIJXw3Gv079DDkRdStugGOiJ80"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=House%20of%20Boards%2C%20First%20floor%2C%202519%2C%20Hudson%20Ln%2C%20Kingsway%20Camp%2C%20GTB%20Nagar%2C%20New%20Delhi%2C%20Delhi%2C%20110009&query_place_id=ChIJXw3Gv079DDkRdStugGOiJ80"
phone: "+91 78274 55135"
hours: "Monday: 12:00 - 11:00 PM; Tuesday: 12:00 - 11:00 PM; Wednesday: 12:00 - 11:00 PM; Thursday: Closed; Friday: 12:00 - 11:00 PM; Saturday: 12:00 - 11:00 PM; Sunday: 12:00 - 11:00 PM"
google_rating: "4.7 (361 reviews)"
website: "https://houseofboards.in/"
instagram: ""
icon_url: "https://houseofboards.in/wp-content/uploads/2025/05/cropped-logo-removebg-preview-180x180.png"
hero_image_url: ""
founder_or_owner: ""
blurb: "A Hudson Lane board game cafe in North Campus, described by District as Delhi's first dedicated board gaming cafe, with 200+ games and game masters."
notes: "Closed Thursdays. Full logo: https://houseofboards.in/wp-content/uploads/2025/05/logo-removebg-preview.png"
```

<a id="game-on-board-delhi"></a>
### Game On Board (Delhi)

Game On Board's Delhi branch in Malviya Nagar with the same library, game masters and event calendar.

```yaml
id: "game-on-board-delhi"
name: "Game On Board (Delhi)"
category: "Board game cafe"
city: "New Delhi (Malviya Nagar)"
state: "Delhi"
address: "First Floor, No, 10 & 11, Corner Market, Sadhna Enclave, Malviya Nagar, New Delhi, Delhi 110017"
latitude: "28.5388974"
longitude: "77.2136058"
google_place_id: "ChIJnZHEDobjDDkRkUWKpRNlh70"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Game%20On%20Board%20%28Delhi%29%2C%20First%20Floor%2C%20No%2C%2010%20%26%2011%2C%20Corner%20Market%2C%20Sadhna%20Enclave%2C%20Malviya%20Nagar%2C%20New%20Delhi%2C%20Delhi%20110017&query_place_id=ChIJnZHEDobjDDkRkUWKpRNlh70"
phone: "+91 92669 88840"
hours: "Monday: 12:00 - 11:00 PM; Tuesday: 12:00 - 11:00 PM; Wednesday: 12:00 - 11:00 PM; Thursday: 12:00 - 11:00 PM; Friday: 12:00 - 11:00 PM; Saturday: 12:00 - 11:00 PM; Sunday: 12:00 - 11:00 PM"
google_rating: "4.7 (516 reviews)"
website: "https://gameonboard.in/"
instagram: ""
icon_url: "https://www.google.com/s2/favicons?domain=gameonboard.in&sz=128"
hero_image_url: ""
founder_or_owner: ""
blurb: "Game On Board's Delhi branch in Malviya Nagar with the same library, game masters and event calendar."
notes: ""
```

<a id="got-board"></a>
### Got Board

A rooftop terrace board game club with one of Delhi's best curated collections and a regular weekend crowd.

```yaml
id: "got-board"
name: "Got Board"
category: "Board game club / lounge"
city: "New Delhi (Paschim Vihar)"
state: "Delhi"
address: "House 414, Block A4, Paschim Vihar, New Delhi, Delhi 110063"
latitude: "28.6720273"
longitude: "77.1112011"
google_place_id: "ChIJnWoW2gQFDTkRGMubv7FPa2E"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Got%20Board%2C%20House%20414%2C%20Block%20A4%2C%20Paschim%20Vihar%2C%20New%20Delhi%2C%20Delhi%20110063&query_place_id=ChIJnWoW2gQFDTkRGMubv7FPa2E"
phone: "+91 78383 85562"
hours: "Mostly weekends; message host before visiting"
google_rating: "5.0 (120 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: "Ankit (host, per Google reviews)"
blurb: "A rooftop terrace board game club with one of Delhi's best curated collections and a regular weekend crowd."
notes: "Message the host before visiting."
```

<a id="do-or-dice"></a>
### Do or Dice

A small, host-led board game space with a great collection, masala chai and charcuterie boards.

```yaml
id: "do-or-dice"
name: "Do or Dice"
category: "Board game club / lounge"
city: "New Delhi (Vasant Vihar)"
state: "Delhi"
address: "66, First Floor, Vasant Marg, Block E, Vasant Vihar, New Delhi, Delhi 110057"
latitude: "28.562635"
longitude: "77.1618261"
google_place_id: "ChIJeQTfbucdDTkRFFM-cjkoA-A"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Do%20or%20Dice%2C%2066%2C%20First%20Floor%2C%20Vasant%20Marg%2C%20Block%20E%2C%20Vasant%20Vihar%2C%20New%20Delhi%2C%20Delhi%20110057&query_place_id=ChIJeQTfbucdDTkRFFM-cjkoA-A"
phone: "+91 83778 07481"
hours: "Mon-Fri 8:30-10:00 PM; Sat-Sun closed (per Google)"
google_rating: "5.0 (9 reviews)"
website: ""
instagram: "https://www.instagram.com/theboardgamingcouple/"
icon_url: ""
hero_image_url: ""
founder_or_owner: "Nikhil (host, per Google reviews)"
blurb: "A small, host-led board game space with a great collection, masala chai and charcuterie boards."
notes: "Google hours look evening-only; check Instagram."
```

## Haryana

<a id="game-on-board-gurugram"></a>
### Game On Board (Gurugram)

Billed as Delhi NCR's first board game cafe: 350-500+ games, game masters, food, and nightly events like Catan, Mafia and strategy nights.

```yaml
id: "game-on-board-gurugram"
name: "Game On Board (Gurugram)"
category: "Board game cafe"
city: "Gurugram (Sector 51, Ocus Quantum)"
state: "Haryana"
address: "First Floor, Ocus Quantum, UG-2, Sector 51, Gurugram, Haryana 122018"
latitude: "28.4249303"
longitude: "77.06854129999999"
google_place_id: "ChIJ2wc8sIMjDTkRIvJtGZZpVfs"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Game%20On%20Board%20%28Gurugram%29%2C%20First%20Floor%2C%20Ocus%20Quantum%2C%20UG-2%2C%20Sector%2051%2C%20Gurugram%2C%20Haryana%20122018&query_place_id=ChIJ2wc8sIMjDTkRIvJtGZZpVfs"
phone: "+91 92669 88840"
hours: "Monday: 12:00 - 11:00 PM; Tuesday: 12:00 - 11:00 PM; Wednesday: 12:00 - 11:00 PM; Thursday: 12:00 - 11:00 PM; Friday: 12:00 - 11:00 PM; Saturday: 12:00 - 11:00 PM; Sunday: 12:00 - 11:00 PM"
google_rating: "4.8 (799 reviews)"
website: "https://gameonboard.in/"
instagram: ""
icon_url: "https://www.google.com/s2/favicons?domain=gameonboard.in&sz=128"
hero_image_url: ""
founder_or_owner: ""
blurb: "Billed as Delhi NCR's first board game cafe: 350-500+ games, game masters, food, and nightly events like Catan, Mafia and strategy nights."
notes: ""
```

<a id="dice-fork"></a>
### Dice & Fork

A board game cafe on Golf Course Extension Road, open daily till 11:30 PM.

```yaml
id: "dice-fork"
name: "Dice & Fork"
category: "Board game cafe"
city: "Gurugram (Sector 65, M3M 65th Avenue)"
state: "Haryana"
address: "R8 LG06 & 07, M3M 65th Avenue, Golf Course Ext Rd, Sector 65, Gurugram, Haryana 122101"
latitude: "28.4057015"
longitude: "77.06523880000002"
google_place_id: "ChIJLas9YokjDTkRfx4at36AnW0"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Dice%20%26%20Fork%2C%20R8%20LG06%20%26%2007%2C%20M3M%2065th%20Avenue%2C%20Golf%20Course%20Ext%20Rd%2C%20Sector%2065%2C%20Gurugram%2C%20Haryana%20122101&query_place_id=ChIJLas9YokjDTkRfx4at36AnW0"
phone: "+91 97981 55548"
hours: "Monday: 11:30 AM - 11:30 PM; Tuesday: 11:30 AM - 11:30 PM; Wednesday: 11:30 AM - 11:30 PM; Thursday: 11:30 AM - 11:30 PM; Friday: 11:30 AM - 11:30 PM; Saturday: 11:30 AM - 11:30 PM; Sunday: 11:30 AM - 11:30 PM"
google_rating: "4.7 (221 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A board game cafe on Golf Course Extension Road, open daily till 11:30 PM."
notes: ""
```

## West Bengal

<a id="pair-a-dice-board-games-cafe-kolkata"></a>
### Pair A Dice - Board Games Cafe (Kolkata)

A central Kolkata board game cafe with a veg-friendly multi-cuisine menu, open late on weekends.

```yaml
id: "pair-a-dice-board-games-cafe-kolkata"
name: "Pair A Dice - Board Games Cafe (Kolkata)"
category: "Board game cafe"
city: "Kolkata (Esplanade / Royd Street)"
state: "West Bengal"
address: "Ground Floor, Lunawat House, 11, Royd St, opposite indian overseas bank, Esplanade, Taltala, Kolkata, West Bengal 700016"
latitude: "22.5528875"
longitude: "88.35514069999999"
google_place_id: "ChIJLx6PU1V3AjoRFsl6PC7Bcgs"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Pair%20A%20Dice%20-%20Board%20Games%20Cafe%20%28Kolkata%29%2C%20Ground%20Floor%2C%20Lunawat%20House%2C%2011%2C%20Royd%20St%2C%20opposite%20indian%20overseas%20bank%2C%20Esplanade%2C%20Taltala%2C%20Kolkata%2C%20West%20Bengal%20700016&query_place_id=ChIJLx6PU1V3AjoRFsl6PC7Bcgs"
phone: "+91 86971 79705"
hours: "Monday: 11:30 AM - 10:30 PM; Tuesday: 11:30 AM - 10:30 PM; Wednesday: 11:30 AM - 10:30 PM; Thursday: 11:30 AM - 10:30 PM; Friday: 12:00 PM - 1:00 AM; Saturday: 12:00 PM - 1:00 AM; Sunday: 12:00 PM - 1:00 AM"
google_rating: "4.5 (922 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A central Kolkata board game cafe with a veg-friendly multi-cuisine menu, open late on weekends."
notes: ""
```

<a id="mossa-board-games-cafe"></a>
### Mossa - Board Games Cafe

A Salt Lake cafe with 70+ games, dedicated mahjong tables, sports screenings and a private room, in the old Carnival cinema building.

```yaml
id: "mossa-board-games-cafe"
name: "Mossa - Board Games Cafe"
category: "Board game cafe"
city: "Kolkata (Salt Lake Sector 3)"
state: "West Bengal"
address: "4th Floor, Downtown Mall, 177-178, IB Block, Sector 3, Salt Lake (Bidhannagar), Kolkata, West Bengal 700106"
latitude: "22.5734565"
longitude: "88.4136008"
google_place_id: "ChIJHewm-id1AjoRw_35CS0Nx3U"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Mossa%20-%20Board%20Games%20Cafe%2C%204th%20Floor%2C%20Downtown%20Mall%2C%20177-178%2C%20IB%20Block%2C%20Sector%203%2C%20Salt%20Lake%20%28Bidhannagar%29%2C%20Kolkata%2C%20West%20Bengal%20700106&query_place_id=ChIJHewm-id1AjoRw_35CS0Nx3U"
phone: "+91 90073 16760"
hours: "Mon-Thu 2:00 PM-12:00 AM; Fri-Sun 2:00 PM-1:00 AM"
google_rating: "4.7 (49 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A Salt Lake cafe with 70+ games, dedicated mahjong tables, sports screenings and a private room, in the old Carnival cinema building."
notes: ""
```


<a id="gamerheads"></a>
### Gamerheads

A Park Circus board game club that hosts in-person game nights and teaches new titles.

```yaml
id: "gamerheads"
name: "Gamerheads"
category: "Board game club / lounge"
city: "Kolkata (Park Circus / Ballygunge)"
state: "West Bengal"
address: "4A, Ashoka Towers, 11A Palm Avenue, Park Circus, Ballygunge, Kolkata, West Bengal 700019"
latitude: "22.535488"
longitude: "88.369682"
google_place_id: "ChIJPzS50Ht3AjoRDa3437_RWYM"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Gamerheads%2C%204A%2C%20Ashoka%20Towers%2C%2011A%2C%20Palm%20Ave%2C%20Park%20Circus%2C%20Ballygunge%2C%20Kolkata%2C%20West%20Bengal%20700019&query_place_id=ChIJPzS50Ht3AjoRDa3437_RWYM"
phone: "+91 94331 31619"
hours: ""
google_rating: "5.0 (13 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A Park Circus board game club that hosts in-person game nights and teaches new titles."
notes: ""
```

<a id="bored-gamers-in"></a>
### Bored.Gamers.In

An Esplanade board game club offering rentals, gifting and hosted events, open daily 10:00 AM to 5:00 PM.

```yaml
id: "bored-gamers-in"
name: "Bored.Gamers.In"
category: "Board game club / lounge"
city: "Kolkata (Esplanade / Bentinck Street)"
state: "West Bengal"
address: "2nd Floor, A. C. Mansion, 72 Bentinck Street, Esplanade, Kolkata, West Bengal 700013"
latitude: "22.569927"
longitude: "88.353327"
google_place_id: "ChIJ79m6EfN3AjoRGuBQpLq92Vg"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Bored.Gamers.In%2C%202nd%20Floor%2C%20A.%20C.%20Mansion%2C%2072%2C%20Bentinck%20St%2C%20Esplanade%2C%20Kolkata%2C%20West%20Bengal%20700013&query_place_id=ChIJ79m6EfN3AjoRGuBQpLq92Vg"
phone: "+91 98300 69116"
hours: "Daily 10:00 AM-5:00 PM"
google_rating: "5.0 (34 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "An Esplanade board game club offering rentals, gifting and hosted events, open daily 10:00 AM to 5:00 PM."
notes: ""
```

## Gujarat

<a id="the-boardgames-cafe"></a>
### THE BOARDGAMES CAFE

A board game cafe at Bhat Circle, open till 2 AM on weekends.

```yaml
id: "the-boardgames-cafe"
name: "THE BOARDGAMES CAFE"
category: "Board game cafe"
city: "Ahmedabad (Bhat, near Gandhinagar)"
state: "Gujarat"
address: "3rd Floor, Xperia, 301, Bhat Cir, opposite Radhe Fortune, GIDC Bhat, Sughad, Ahmedabad, Gujarat 382428"
latitude: "23.1165883"
longitude: "72.6290168"
google_place_id: "ChIJHeB0QgCBXjkRjRcuezs7yeY"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=THE%20BOARDGAMES%20CAFE%2C%203rd%20Floor%2C%20Xperia%2C%20301%2C%20Bhat%20Cir%2C%20opposite%20Radhe%20Fortune%2C%20GIDC%20Bhat%2C%20Sughad%2C%20Ahmedabad%2C%20Gujarat%20382428&query_place_id=ChIJHeB0QgCBXjkRjRcuezs7yeY"
phone: ""
hours: "Monday: 11:00 AM - 12:00 AM; Tuesday: 11:00 AM - 12:00 AM; Wednesday: 11:00 AM - 12:00 AM; Thursday: 11:00 AM - 12:00 AM; Friday: 11:00 AM - 12:00 AM; Saturday: 11:00 AM - 2:00 AM; Sunday: 11:00 AM - 2:00 AM"
google_rating: "4.6 (102 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A board game cafe at Bhat Circle, open till 2 AM on weekends."
notes: ""
```

<a id="unlocked-cafe"></a>
### Unlocked Cafe

A very popular veg games cafe in Navrangpura with board games and other activities alongside food.

```yaml
id: "unlocked-cafe"
name: "Unlocked Cafe"
category: "Cafe with a board game library"
city: "Ahmedabad (Navrangpura)"
state: "Gujarat"
address: "Umashankar Joshi Marg, near Girish Cold Drinks, Vasant Vihar, Navrangpura, Ahmedabad, Gujarat 380006"
latitude: "23.0331501"
longitude: "72.5577768"
google_place_id: "ChIJA1Y4O_KEXjkR4BUxsTzv730"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Unlocked%20Cafe%2C%20Umashankar%20Joshi%20Marg%2C%20near%20Girish%20Cold%20Drinks%2C%20Vasant%20Vihar%2C%20Navrangpura%2C%20Ahmedabad%2C%20Gujarat%20380006&query_place_id=ChIJA1Y4O_KEXjkR4BUxsTzv730"
phone: "+91 79 4890 0165"
hours: "Monday: 11:30 AM - 10:30 PM; Tuesday: 11:30 AM - 10:30 PM; Wednesday: 11:30 AM - 10:30 PM; Thursday: 11:30 AM - 10:30 PM; Friday: 11:30 AM - 10:30 PM; Saturday: 11:30 AM - 11:00 PM; Sunday: 11:30 AM - 11:00 PM"
google_rating: "4.2 (4953 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A very popular veg games cafe in Navrangpura with board games and other activities alongside food."
notes: ""
```

<a id="one20mins-hub"></a>
### One20mins HUB

A highly rated games hub in South Bopal, open till 1 AM. One20mins also has hubs at SBR, Nikol and Shyamal.

```yaml
id: "one20mins-hub"
name: "One20mins HUB"
category: "Board game cafe"
city: "Ahmedabad (South Bopal)"
state: "Gujarat"
address: "first floor, Marigold 128-130, South Bopal, Bopal, Ahmedabad, Gujarat 380057"
latitude: "23.0155832"
longitude: "72.4670247"
google_place_id: "ChIJnQDyWwCbXjkRn3uJGUEaHMI"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=One20mins%20HUB%2C%20first%20floor%2C%20Marigold%20128-130%2C%20South%20Bopal%2C%20Bopal%2C%20Ahmedabad%2C%20Gujarat%20380057&query_place_id=ChIJnQDyWwCbXjkRn3uJGUEaHMI"
phone: "+91 99982 13120"
hours: "Monday: 11:00 AM - 1:00 AM; Tuesday: 11:00 AM - 1:00 AM; Wednesday: 11:00 AM - 1:00 AM; Thursday: 11:00 AM - 1:00 AM; Friday: 11:00 AM - 1:00 AM; Saturday: 11:00 AM - 1:00 AM; Sunday: 11:00 AM - 1:00 AM"
google_rating: "4.9 (1714 reviews)"
website: "https://one20mins.com/"
instagram: "https://www.instagram.com/one20mins/"
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A highly rated games hub in South Bopal, open till 1 AM. One20mins also has hubs at SBR, Nikol and Shyamal."
notes: ""
```


<a id="one20mins-hub-sbr"></a>
### One20mins HUB - SBR

A One20mins games hub off SBR in Thaltej, open till 1 AM.

```yaml
id: "one20mins-hub-sbr"
name: "One20mins HUB - SBR"
category: "Board game cafe"
city: "Ahmedabad (Thaltej)"
state: "Gujarat"
address: "No 8, FF, Times Square 2, off SBR, Thaltej, Ahmedabad, Gujarat 380059"
latitude: "23.0449232"
longitude: "72.5076343"
google_place_id: "ChIJOa_AlGubXjkRdO5p-EAhEF4"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=One20mins%20HUB%20-%20SBR%2C%20No%208%2C%20FF%2C%20Times%20Square%202%2C%20off%20SBR%2C%20Thaltej%2C%20Ahmedabad%2C%20Gujarat%20380059&query_place_id=ChIJOa_AlGubXjkRdO5p-EAhEF4"
phone: "+91 99982 13120"
hours: "Monday: 11:00 AM - 1:00 AM; Tuesday: 11:00 AM - 1:00 AM; Wednesday: 11:00 AM - 1:00 AM; Thursday: 11:00 AM - 1:00 AM; Friday: 11:00 AM - 1:00 AM; Saturday: 11:00 AM - 1:00 AM; Sunday: 11:00 AM - 1:00 AM"
google_rating: "4.9 (327 reviews)"
website: "https://one20mins.com/"
instagram: "https://www.instagram.com/one20mins/"
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A One20mins games hub off SBR in Thaltej, open till 1 AM."
notes: ""
```

<a id="one20mins-hub-nikol"></a>
### One20mins HUB - Nikol

A One20mins games hub in Nikol, open till 1 AM.

```yaml
id: "one20mins-hub-nikol"
name: "One20mins HUB - Nikol"
category: "Board game cafe"
city: "Ahmedabad (Nikol)"
state: "Gujarat"
address: "2nd Floor, The Gateway, 235-236, Sardar Patel Ring Rd, near Parekh Hospital, Nikol, Ahmedabad, Gujarat 380049"
latitude: "23.0431727"
longitude: "72.6784073"
google_place_id: "ChIJkTkWNCSHXjkRltaekcGaTDk"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=One20mins%20HUB%20-%20Nikol%2C%202nd%20Floor%2C%20The%20Gateway%2C%20235-236%2C%20Sardar%20Patel%20Ring%20Rd%2C%20near%20Parekh%20Hospital%2C%20Nikol%2C%20Ahmedabad%2C%20Gujarat%20380049&query_place_id=ChIJkTkWNCSHXjkRltaekcGaTDk"
phone: "+91 99982 13120"
hours: "Monday: 11:00 AM - 1:00 AM; Tuesday: 11:00 AM - 1:00 AM; Wednesday: 11:00 AM - 1:00 AM; Thursday: 11:00 AM - 1:00 AM; Friday: 11:00 AM - 1:00 AM; Saturday: 11:00 AM - 1:00 AM; Sunday: 11:00 AM - 1:00 AM"
google_rating: "5.0 (85 reviews)"
website: "https://one20mins.com/"
instagram: "https://www.instagram.com/one20mins/"
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A One20mins games hub in Nikol, open till 1 AM."
notes: ""
```

<a id="one20mins-hub-shyamal"></a>
### One20mins Hub - Shyamal

A One20mins games hub at Iconic Shyamal, open till 1 AM.

```yaml
id: "one20mins-hub-shyamal"
name: "One20mins Hub - Shyamal"
category: "Board game cafe"
city: "Ahmedabad (Shyamal)"
state: "Gujarat"
address: "Gate No 2, 113, Iconic Shyamal, First Floor, beside Realme, Ahmedabad, Gujarat 380015"
latitude: "23.0151407"
longitude: "72.5308423"
google_place_id: "ChIJJQ8uvFqFXjkR__eDOA0dMBU"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=One20mins%20Hub%20-%20Shyamal%2C%20Gate%20No%202%2C%20113%2C%20Iconic%20Shyamal%2C%20First%20Floor%2C%20beside%20Realme%2C%20Ahmedabad%2C%20Gujarat%20380015&query_place_id=ChIJJQ8uvFqFXjkR__eDOA0dMBU"
phone: "+91 99982 13120"
hours: "Monday: 11:00 AM - 1:00 AM; Tuesday: 11:00 AM - 1:00 AM; Wednesday: 11:00 AM - 1:00 AM; Thursday: 11:00 AM - 1:00 AM; Friday: 11:00 AM - 1:00 AM; Saturday: 11:00 AM - 1:00 AM; Sunday: 11:00 AM - 1:00 AM"
google_rating: "4.8 (716 reviews)"
website: "https://one20mins.com/"
instagram: "https://www.instagram.com/one20mins/"
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A One20mins games hub at Iconic Shyamal, open till 1 AM."
notes: ""
```
<a id="anand-boardgame-club-abc"></a>
### Anand Boardgame Club (ABC)

A warm community club meeting at Comfy, Vallabh Vidyanagar, with weekend board game sessions plus book clubs and pickleball.

```yaml
id: "anand-boardgame-club-abc"
name: "Anand Boardgame Club (ABC)"
category: "Board game club / lounge"
city: "Anand (Vallabh Vidyanagar)"
state: "Gujarat"
address: "Comfy, Comfy Circle, Mahadev, Vallabh Vidyanagar, Anand, Gujarat 388120"
latitude: "22.5497589"
longitude: "72.9293417"
google_place_id: "ChIJE0tUFelPXjkRtIsz2W5EHUE"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Anand%20Boardgame%20Club%20%28ABC%29%2C%20Comfy%2C%20Comfy%20Circle%2C%20Mahadev%2C%20Vallabh%20Vidyanagar%2C%20Anand%2C%20Gujarat%20388120&query_place_id=ChIJE0tUFelPXjkRtIsz2W5EHUE"
phone: "+91 99786 77928"
hours: ""
google_rating: "5.0 (232 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: "Luv and Kush (hosts, per Google reviews)"
blurb: "A warm community club meeting at Comfy, Vallabh Vidyanagar, with weekend board game sessions plus book clubs and pickleball."
notes: ""
```

<a id="shudon-board-game-club"></a>
### Shudon Board Game Club

A dedicated board game club in Sargasan, Gandhinagar.

```yaml
id: "shudon-board-game-club"
name: "Shudon Board Game Club"
category: "Board game club / lounge"
city: "Gandhinagar (Sargasan)"
state: "Gujarat"
address: "501, 5th Floor, Shreeji Signature, opp. Aashka Hospital, Sargasan, Gandhinagar, Gujarat 382419"
latitude: "23.1848375"
longitude: "72.6226768"
google_place_id: "ChIJe57HAcUrXDkRUdlBqUDnoDI"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Shudon%20Board%20Game%20Club%2C%20501%2C%205th%20Floor%2C%20Shreeji%20Signature%2C%20opp.%20Aashka%20Hospital%2C%20Sargasan%2C%20Gandhinagar%2C%20Gujarat%20382419&query_place_id=ChIJe57HAcUrXDkRUdlBqUDnoDI"
phone: "+91 73833 26663"
hours: ""
google_rating: "4.9 (350 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A dedicated board game club in Sargasan, Gandhinagar."
notes: ""
```

<a id="geeks-haveli"></a>
### Geeks' Haveli

Surat's manga-and-board-games den, with walls of manga, a strong game collection and very reasonable prices.

```yaml
id: "geeks-haveli"
name: "Geeks' Haveli"
category: "Board game cafe"
city: "Surat (Athwa)"
state: "Gujarat"
address: "B/72, Jivkor Nagar Society, Ashirwad Palace Rd, Athwa, Surat, Gujarat 395001"
latitude: "21.1670188"
longitude: "72.8117103"
google_place_id: "ChIJ4yMpdTdP4DsRQG1qDFz0S6o"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Geeks%27%20Haveli%2C%20B/72%2C%20Jivkor%20Nagar%20Society%2C%20Ashirwad%20Palace%20Rd%2C%20Athwa%2C%20Surat%2C%20Gujarat%20395001&query_place_id=ChIJ4yMpdTdP4DsRQG1qDFz0S6o"
phone: "+91 84274 08279"
hours: "Tue-Fri 11:30 AM-11:30 PM; Sat-Sun 10:00 AM-11:30 PM; Mon closed"
google_rating: "5.0 (11 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "Surat's manga-and-board-games den, with walls of manga, a strong game collection and very reasonable prices."
notes: ""
```

## Madhya Pradesh

<a id="meepleton-board-game-cafe"></a>
### Meepleton Board Game Cafe

A plant-filled, cosy board game cafe with a unique library and weekend Blood on the Clocktower events.

```yaml
id: "meepleton-board-game-cafe"
name: "Meepleton Board Game Cafe"
category: "Board game cafe"
city: "Bhopal (Kolar Road)"
state: "Madhya Pradesh"
address: "DK-2/232, Danish Kunj, Kolar Rd, Bhopal, Madhya Pradesh 462042"
latitude: "23.1734382"
longitude: "77.4250563"
google_place_id: "ChIJtfDt7YVDfDkRUp6LZHQ2C8I"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Meepleton%20Board%20Game%20Cafe%2C%20DK-2/232%2C%20Danish%20Kunj%2C%20Kolar%20Rd%2C%20Bhopal%2C%20Madhya%20Pradesh%20462042&query_place_id=ChIJtfDt7YVDfDkRUp6LZHQ2C8I"
phone: "+91 89892 08432"
hours: "Wed-Mon 2:00-10:30 PM; Tue closed"
google_rating: "4.9 (264 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: "Aniket (storyteller/host, per Google reviews)"
blurb: "A plant-filled, cosy board game cafe with a unique library and weekend Blood on the Clocktower events."
notes: ""
```

<a id="roll-n-riddle"></a>
### Roll n Riddle

Indore's dedicated board game cafe with a good mix of strategy and party games.

```yaml
id: "roll-n-riddle"
name: "Roll n Riddle"
category: "Board game cafe"
city: "Indore (MR-4, Mahalaxmi Nagar)"
state: "Madhya Pradesh"
address: "727, Sector-R, Main Rd, below Hotel Nova Stay, MR-4, Mahalaxmi Nagar, Indore, Madhya Pradesh 452010"
latitude: "22.7584438"
longitude: "75.9124635"
google_place_id: "ChIJZTwoKTz9YjkRvhm3iKaATVM"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Roll%20n%20Riddle%2C%20727%2C%20Sector-R%2C%20Main%20Rd%2C%20below%20Hotel%20Nova%20Stay%2C%20MR-4%2C%20Mahalaxmi%20Nagar%2C%20Indore%2C%20Madhya%20Pradesh%20452010&query_place_id=ChIJZTwoKTz9YjkRvhm3iKaATVM"
phone: "+91 80856 09149"
hours: "Tue-Fri 2:30-11:30 PM; Sat-Sun 1:00-11:30 PM; Mon closed"
google_rating: "4.5 (31 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "Indore's dedicated board game cafe with a good mix of strategy and party games."
notes: "Mixed reviews on hosting large parties."
```

<a id="offline-cafe-bhopal"></a>
### Offline Cafe

A Chuna Bhatti cafe built around board games, with staff to help beginners pick and learn a game, and regular board game and food nights.

```yaml
id: "offline-cafe-bhopal"
name: "Offline Cafe"
category: "Board game cafe"
city: "Bhopal (Chuna Bhatti)"
state: "Madhya Pradesh"
address: "30 Main Road, Deepak Society, Chuna Bhatti, Bhopal, Madhya Pradesh 462016"
latitude: "23.1998818"
longitude: "77.4166921"
google_place_id: "ChIJH-o0ntZDfDkRiI7ttU7LulY"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Offline%20Cafe%2C%2030%20Main%20Road%2C%20Deepak%20Society%2C%20Chuna%20Bhatti%2C%20Bhopal%2C%20Madhya%20Pradesh%20462016&query_place_id=ChIJH-o0ntZDfDkRiI7ttU7LulY"
phone: "+91 93434 38812"
hours: ""
google_rating: "5.0 (28 reviews)"
website: ""
instagram: "https://www.instagram.com/offline_cafe_bhopal"
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A Chuna Bhatti cafe built around board games, with staff to help beginners pick and learn a game, and regular board game and food nights."
notes: ""
```

## Uttarakhand

<a id="board-and-banter"></a>
### Board And Banter

Dehradun's board gaming cafe with a big, reasonably priced collection, staff who moderate games and a snacks menu.

```yaml
id: "board-and-banter"
name: "Board And Banter"
category: "Board game cafe"
city: "Dehradun (Banjarawala)"
state: "Uttarakhand"
address: "Chanakyapuri, Rajeev Nagar, Banjarawala, Dehradun, Uttarakhand 248121"
latitude: "30.2829596"
longitude: "78.0401098"
google_place_id: "ChIJ0Z00SbEpCTkRvWLHcT58d64"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Board%20And%20Banter%2C%20Chanakyapuri%2C%20Rajeev%20Nagar%2C%20Banjarawala%2C%20Dehradun%2C%20Uttarakhand%20248121&query_place_id=ChIJ0Z00SbEpCTkRvWLHcT58d64"
phone: "+91 88597 82688"
hours: "Tue-Sun ~12:00-10:00 PM; Mon 4:00-10:00 PM"
google_rating: "4.9 (26 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "Dehradun's board gaming cafe with a big, reasonably priced collection, staff who moderate games and a snacks menu."
notes: ""
```

## Andhra Pradesh

<a id="play-platter"></a>
### Play & Platter

A Vijayawada board game centre with a cozy setting and staff who clearly explain (and referee) social deduction games.

```yaml
id: "play-platter"
name: "Play & Platter"
category: "Board game cafe"
city: "Vijayawada (Patamata)"
state: "Andhra Pradesh"
address: "2nd Floor, Amaravani Estates, Panta Kaluva Rd, Maruti Colony, Patamata, Vijayawada, Andhra Pradesh 520008"
latitude: "16.4965031"
longitude: "80.664814"
google_place_id: "ChIJcyBXZdAvA4sRZZmzvEwoJuQ"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=Play%20%26%20Platter%2C%202nd%20Floor%2C%20Amaravani%20Estates%2C%20Panta%20Kaluva%20Rd%2C%20Maruti%20Colony%2C%20Patamata%2C%20Vijayawada%2C%20Andhra%20Pradesh%20520008&query_place_id=ChIJcyBXZdAvA4sRZZmzvEwoJuQ"
phone: "+91 77994 05078"
hours: "Mon-Fri 2:00-10:00 PM; Sat-Sun 2:00-11:00 PM"
google_rating: "5.0 (284 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A Vijayawada board game centre with a cozy setting and staff who clearly explain (and referee) social deduction games."
notes: ""
```

## Chhattisgarh

<a id="the-third-space-bilaspur"></a>
### The Third Space - Game Cafe

A board game cafe in Bilaspur with a pool table, food and a casual lounge, open daily from 2 PM.

```yaml
id: "the-third-space-bilaspur"
name: "The Third Space - Game Cafe"
category: "Hybrid (board games + video games / pool / arcade)"
city: "Bilaspur (Vyapar Vihar)"
state: "Chhattisgarh"
address: "Vyapar Vihar Rd, above Malwa TVS showroom, in front of Elite Hospital, Bilaspur, Chhattisgarh 495001"
latitude: "22.0678084"
longitude: "82.1476466"
google_place_id: "ChIJLdGFJgALKDoRSXJeendjq6g"
google_maps_url: "https://www.google.com/maps/search/?api=1&query=The%20Third%20Space%20-%20Game%20Cafe%2C%20Vyapar%20Vihar%20Rd%2C%20above%20Malwa%20TVS%20showroom%2C%20in%20front%20of%20Elite%20Hospital%2C%20Bilaspur%2C%20Chhattisgarh%20495001&query_place_id=ChIJLdGFJgALKDoRSXJeendjq6g"
phone: "+91 70004 67487"
hours: "Daily 2:00-11:00 PM"
google_rating: "4.7 (92 reviews)"
website: ""
instagram: ""
icon_url: ""
hero_image_url: ""
founder_or_owner: ""
blurb: "A board game cafe in Bilaspur with a pool table, food and a casual lounge, open daily from 2 PM."
notes: ""
```

## Appendix A: Cafes that keep board games (not game-first) or need verification

| Name | City | Note | Google Maps |
|---|---|---|---|
| Abongchiiz | New Delhi (Hudson Lane) | Popular cafe with childhood classics (carrom, Ludo, Snakes & Ladders). | [map](https://www.google.com/maps/search/?api=1&query=Abongchiiz%2C%209%2C%20DDA%2C%20Hudson%20Ln%2C%20Hudson%20Lane%2C%20GTB%20Nagar%2C%20Delhi%2C%20110009&query_place_id=ChIJQUMQi70CDTkRDDttknoymiw) |
| Waari Book Cafe | Pune (Kothrud) | Book cafe and work space with classic board games. | [map](https://www.google.com/maps/search/?api=1&query=Waari%20Book%20Cafe%2C%20Pune%20%28Kothrud%29&query_place_id=ChIJ84o8AZW_wjsRng2C3k_O2Og) |
| The Third Space | Pune (Model Colony) | Community cafe with board game events, pool and workshops. | [map](https://www.google.com/maps/search/?api=1&query=The%20Third%20Space%2C%20Pune%20%28Model%20Colony%29&query_place_id=ChIJBUxDOLy_wjsR6DZJ7JbUqxQ) |
| Cafe Elo | Nashik (Gangapur Road) | New cafe with plenty of board games on the shelf. | [map](https://www.google.com/maps/search/?api=1&query=Cafe%20Elo%2C%20Shop%201%2C%20Ganesh%20Atlantis%2C%20Gangapur%20Rd%2C%20near%20Akashwani%20Tower%2C%20Nashik%2C%20Maharashtra%20422013&query_place_id=ChIJz3p1OQDr3TsRZCkxSh55Gho) |
| Ludo and Latte | Mohali (Sector 74A) | Name suggests games; not confirmed as a board game cafe. | [map](https://www.google.com/maps/search/?api=1&query=Ludo%20and%20Latte%2C%20SCO%201020-1021%20First%20Floor%2C%20Airport%20Rd%2C%20near%20Croma%2C%20Sector%2074%20A%2C%20Sahibzada%20Ajit%20Singh%20Nagar%2C%20Punjab%20160055&query_place_id=ChIJMVidtJnvDzkRGGL5vVRmyw0) |
| The Play Pad | Lucknow (Aliganj) | Appeared in a board game cafe search; not confirmed. | [map](https://www.google.com/maps/search/?api=1&query=The%20Play%20Pad%2C%20B-36%2C%20near%20Power%20House%20Chauraha%2C%20Sector%20O%2C%20Aliganj%2C%20Lucknow%2C%20Uttar%20Pradesh%20226021&query_place_id=ChIJvz7SSJ9XmTkRSu9wkXRS3yQ) |
| Kukdi Chopdi | Surat (Piplod) | Games/library space; not confirmed as a board game cafe. | [map](https://www.google.com/maps/search/?api=1&query=Kukdi%20Chopdi%2C%20Valentine%20Multiplex%2C%20Piplod%2C%20Surat%2C%20Gujarat%20395007&query_place_id=ChIJe3tg8e9N4DsRVIDXmRc7TXA) |
| Game Town Cafe | Indore (Bicholi Hapsi) | Games cafe; board game focus not confirmed. | [map](https://www.google.com/maps/search/?api=1&query=Game%20Town%20Cafe%2C%20Game%20Town%20Cafe%20Gate%2C%201%2C%20Bicholi%20Hapsi%20Main%20Rd%2C%20near%20Shishu%20Vihar%20School%2C%20Bijali%20Nagar%2C%20Indore%2C%20Madhya%20Pradesh%20452016&query_place_id=ChIJYzuzqKLjYjkR0lZXAgei88c) |
| Slice N Dice Cafe (Pure Veg) | Bengaluru (Rajajinagar) | Name suggests games; reviews only mention food. | [map](https://www.google.com/maps/search/?api=1&query=Slice%20N%20Dice%20Cafe%20%28Pure%20Veg%29%2C%204th%20floor%2C%2069%2C%20West%20of%20Chord%20Road%202nd%20Stage%2C%20Rajajinagar%2C%20Bengaluru%2C%20Karnataka%20560086&query_place_id=ChIJ2VL3vqY9rjsRlGXtPNYBK2s) |

## Appendix B: Community organisers (no fixed cafe)

| Name | City | What they do | Founder / host | Google Maps |
|---|---|---|---|---|
| Victory Point Board Games (@vipo_boardgames) | Bengaluru | Community running about four meetups a week across the city since 2017. | Rohith Dabbiru (Deccan Herald) |  |
| Roll the Dice (@rollthedice_in) | Bengaluru | Revives traditional Indian board games (Pagade, Aadu Huli, Chowka Bara, Pallanguli). | Tanushri S N and Shashishekhar S (The Better India / Deccan Herald) |  |
| All Things Fun (ATF) | Delhi NCR | Organises board gaming meetups across Delhi NCR cafes. | Shrey Pandey (Business Standard) |  |
| Pune Strategy Board Games / Pune Board Gamers | Pune | Long-running meetup community (since 2014), sessions mostly in Baner and Aundh. |  |  |
| Chennai Board Gamers | Chennai | Community started in 2015 that led to The Board Game Lounge. | Arjun Sukumaran and friends |  |

## Appendix C: Closed, moved or unverified

| Name | City | Status |
|---|---|---|
| Ministry of Games (Mulund) | Mumbai | Google listing exists but reviews say the place no longer exists at that address. |
| PHEW (Play Hard Eat Wild) | Bengaluru (BTM) | Featured in older listicles; no current Google listing found. |
| Dice N Dine | Bengaluru | Listed on the BoardGameGeek board game cafe wiki; no current Google listing found. |
| BogglinGames | Kolkata | Listed on the BoardGameGeek board game cafe wiki; no current Google listing found. |
| Nukkad | Pune | Featured in older listicles for Tuesday board game nights; current status unknown. |
| AMMUSEUM - Bond Over Board Games | Hyderabad (Himayatnagar) | Reviews say it rebranded and moved to Begumpet as ParaDice. |
| House of Games (Chennai) | Chennai (Kilpauk) | Closed 26 Nov 2026 after a local reader report. Zomato: permanently closed. The team rebranded and moved to The Chamber of Board Games, Navalur (still listed). |
| GameOn Cafe | Chennai (T. Nagar) | Closed 26 Nov 2026 after a local reader report. Some older listings still show it as open. |
| The Board Room @ PVR INOX (Phoenix Velachery) | Chennai (Velachery) | Closed 26 Nov 2026 after a local reader report. Not the Mylapore branch. |
| The Board Game Castle | Chennai | Merged into Castle of Games (Ekkatuthangal) on 26 Nov 2026. Same phone, new name and address. Old slug 301s to castle-of-games. |

## Sources

- Google Maps / Places data (addresses, coordinates, place IDs, phone, hours, ratings), retrieved 24 Nov 2026
- ZZtoZZ board game cafe map: https://www.zztozz.com/boardgame-cafe
- meeple.in cafe directory: https://meeple.in/the-board/cafes
- Board Game Cafe Finder, India: https://boardgamecafefinder.com/?country=India
- BoardGameGeek wiki, Board Game Cafes: https://boardgamegeek.com/wiki/page/Board_Game_Cafes
- Deccan Herald, Bengaluru board game meetups: https://www.deccanherald.com/india/karnataka/bengaluru/no-child-s-play-board-game-meetups-thriving-in-city-3559781
- Deccan Herald, The Board Game Lounge: https://www.deccanherald.com/sports/first-board-game-cafe-opens-in-chennai-734341.html
- The Hindu (via inkl), Gameistry and Chennai lounges: https://www.inkl.com/news/bored-head-to-chennai-s-board-game-lounges-that-are-packed-with-people-and-games
- The Hindu (via inkl), Board Games Hub Coimbatore: https://www.inkl.com/news/coimbatore-s-board-games-hub-is-a-place-for-fun-frolic-and-food
- The South First, The Board Room and LeSpot founders: https://thesouthfirst.com/featured/from-dice-to-dynasties-how-new-age-board-games-are-bringing-south-indias-heritage-history-to-life
- Enidhi, The Board Room founders: https://enidhi.net/2019/06/boardroom-cafe-mylapore-games-friends.html
- The News Minute, Untangle: https://www.thenewsminute.com/article/do-you-be-puzzle-d-unique-chennai-cafe-great-jigsaw-lovers-148479
- The News Minute, Get On Board Cafe: https://www.thenewsminute.com/article/scrabble-abyss-you-can-play-700-board-games-hyderabad-cafe-85849
- Rocket Health, Now Boarding founders: https://rockethealth.app/mindful-hustle/avikant-bhardwaj-founder-of-now-boarding-cafe
- Mint (via inkl), ReRoll founders: https://www.inkl.com/news/roll-the-dice-to-break-the-ice
- Deccan Chronicle, Bombay Board Game Club: https://www.deccanchronicle.com/tabloid/hyderabad-chronicle/board-game-cafes-are-the-new-hangout-spots-882789
- Homegrown, Chai & Games / Bombay Board Game Club: https://homegrown.co.in/homegrown-explore/enjoy-unique-homegrown-board-games-at-this-cafe-in-mumbai
- Markhub24, Best Friends Cafe: https://www.markhub24.com/post/best-friends-cafe-where-coffee-meets-board-games
- so.city, Game On Board: https://so.city/delhi/article/forget-clubbing-cafe-hopping-when-you-can-go-for-game-nights-at-delhi-ncrs-first-board-game-cafe
- District, Delhi NCR board game cafes: https://www.district.in/blog/board-game-cafes-delhi
- Cafe websites where listed in each entry
