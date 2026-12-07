---
title: "How to playtest your game 1,000 times before a single human sees it"
slug: ai-playtest
url: /guides/ai-playtest
status: draft
last_checked: 2026-12
summary: "A beginner, no-code guide to simulating playtests with a free AI chat tool, using Claim the Night as the running example."
---
# How to playtest your game 1,000 times before a single human sees it

You know the drill. You print the prototype, cut 80 cards, call four friends over on a Sunday, order some snacks. Twenty minutes in, someone finds a move that wins every time. The evening is gone, and what you learned is something you could have found on your own.

A simulation helps with that. The computer plays your game against itself, hundreds or thousands of times, with pretend players (bots) making the moves. You don't need to code. Describe your game to an AI in plain English, and it builds a small web page that plays the game and counts the results. It's good at finding broken strategies, first player advantage, runaway leaders, games that drag, dead cards and rules holes.

Do note that while it can be super smart in finding logical flaws, it can't tell you whether the game is fun, or how it feels at the table. It's a filter, not a replacement for real playtests. Think of it as a way to make sure you value your playtesters' time when they actually sit down to play!

## What you'll need

A laptop with Chrome, Edge or Safari (a phone is too small), your rules written out, 1 to 2 hours the first time, and an AI chat tool. The free plan is enough to start. Prices are as of December 2026, so check before you pay.

- [**Claude**](https://claude.ai)**:** free, with limits. Pro is $20 a month, or $17 a month if you pay for a year (tax may be added in India). The page opens as an artifact beside the chat. I've used it for my own game simulations, and it handles long rulebooks well.
- [**ChatGPT**](https://chatgpt.com)**:** free, with limits. In India, Go is ₹399 a month and Plus is ₹1,999 a month. Press **Preview** on the code block. (This used to be called Canvas.)
- [**Gemini**](https://gemini.google.com)**:** free, with limits. Canvas works on the free plan. Google AI Pro is ₹1,950 a month, and Google AI Plus is ₹399 a month. Below the prompt bar, select **Canvas**, then preview.

Any of these will do. If one gets stuck, try another. If you hit the limit, wait a few hours, or pay for one month and cancel. If you only see code, say: "Show this as a working preview I can click."

## Step by step, with Claim the Night

I'll use my upcoming game, **Claim the Night**, as the example. Two players hold the same 11 star cards, valued 0 to 10. Each turn you both secretly pick a card and a tile on a 5x5 night sky, reveal together, the brighter star takes the tile, and then powers like Fireballs and the Black Hole go off. Three in a row wins the Night, and best of five wins the match.

You can [play Claim the Night free here](https://claim-the-night.vercel.app/) if you want to see what I'm simulating.

### 1. Write your rules so an AI understands them

The AI fills any gap with a guess, and it won't tell you it guessed. Use numbers, not adjectives. List every card. Say when things happen. Write down how ties work. Name or number every board space.

**Prompt 1: check the rules**

```
I'm a board game designer with zero coding knowledge. Explain
everything in plain English. Below are my rules. Don't build
anything yet.

1. Explain the game back to me in under 200 words.
2. List every rule that is unclear or could be read two ways.
3. List every situation the rules don't cover, where you would
   have to guess.

[PASTE YOUR RULES HERE]
```

Answer every question and keep that document as your master copy.

### 2. Build a playable page

**Prompt 2: build it**

```
Now build my game as a single web page that runs in this chat,
with nothing to install. I want the board, my hand and the scores,
kept simple; me playing against a bot that picks random legal
moves; a log that explains every step, including WHY; and a
"New game" button. Use exactly the rules I gave you. If you have
to make any rule decision I didn't cover, list it at the end.
```

Play 3 or 4 games and read the log. If something is wrong, say what you did, what the page did, and what should have happened.

### 3. Add bots and run many games

Random vs Random only tests the rules, not the strategy. Give your bots habits: **Random** (any legal move), **Greedy** (biggest gain right now), **Cautious** (saves strong cards, blocks first), **Aggressive** (always attacks if it can), and **Planner** (tries every move, guesses the reply, picks the best). The Planner should win most of the time if skill matters.

For Claim the Night: **Greedy (Moon Rusher)** plays its highest card toward three in a row. **Cautious (Saver)** plays low cards first, holds the Moon and Fireballs, and blocks two in a row. **Aggressive (Hunter)** picks the play that destroys the most enemy cards.

Use 100 games to check it works, 1,000 for real answers, and 5,000 when two versions look close.

**Prompt 3: add bots and a simulate button**

```
Add these bots, each following the rules and making only legal
moves: Random, Greedy, Cautious, Aggressive, and a Planner that
tries every move, imagines the opponent's best reply, and picks
the best one. [Describe greedy, cautious and aggressive for YOUR
game.] Let me watch any two bots play one game, slowly, with the
log showing why each move was chosen.

Then add a Simulate section: pick two bots (or every bot against
every bot), pick 100, 1,000 or 5,000 games, and a Run button.
Show win rates by seat and by bot, average game length, how games
ended, how often each card was played and the win rate of the
player who played it, and how often the player who was BEHIND at
halfway went on to win. Add a button to download a CSV.
```

Watch one game for each bot first. If a bot isn't behaving like its name, tell the AI. If a big run freezes the chat, open the saved page in Chrome and run it there.

### 4. Read the results and change one rule

Rules of thumb, not laws:

- a seat win rate around 45% to 55% is healthy
- the Planner should beat Random most of the time
- no simple bot should dominate.

Warnings include:

- a card or resource nobody ever uses
- one opening used most of the time
- almost no comebacks once a player is behind.

**Prompt 4: read the numbers and test one change**

```
Here are my simulation results. Explain which numbers look
healthy, which look like warning signs, and what in my rules
might be causing each warning. Suggest 2 or 3 small rule changes
I could test, one at a time. Do NOT tell me whether the game is
fun. Only talk about the numbers.

[PASTE YOUR RESULTS TABLE]

Then add an ON/OFF switch for this one change: <YOUR NEW RULE HERE>. 
Run 2,000 games with the original rule and 2,000 with the new rule, 
using the same bots. Show a side by side table and highlight anything 
that changed by more than 3 percentage points.
```

Ask: did it fix what I wanted, did it break something else, and did a new problem take its place? A change under 3 points is usually just noise. Once it looks good on paper, take it to a human playtest.

### What it found for Claim the Night

These are close to what my own simulations showed, across many thousands of Nights:

- The Planner bot won about 85% of decided Nights. Good news: it's a game of skill, not a coin toss.
- Sirius was the first card played in about 71% of opening turns. A warning sign: turn 1 is on autopilot, so that's what I'm watching in human playtests now.
- The player behind at halfway came back to win only about 14% of the time. On the low side, so I'm asking testers whether they felt out of it once behind.

## Common mistakes

1. Don't trust the first version, don't change several rules at once, and don't run only 50 games (use 1,000).
2. Don't test only with Random bots, or ask the bots whether the game is fun.
3. After any change, ask: "Did you have to make any rule decisions I didn't give you? List them."
4. Bots are a poor fit for bluffing, negotiation or party games. With the right model and bot setup it can work well, but that's a post for another day.

## Other tools

You don't need these to follow this guide.

- [**Machinations**](https://machinations.io/)**:** no-code for economy loops. Free Community plan, but diagrams are public.
- [**AnyDice**](https://anydice.com/)**:** free for dice odds.
- **A spreadsheet:** card-draw odds. Ask the AI to write the formula.
- [**Screentop.gg**](https://screentop.gg)**:** online tables for human playtests. Free plan, with a paid tier.
- [**Tabletop Simulator**](https://store.steampowered.com/app/286160/Tabletop_Simulator/)**:** human playtests in a 3D table. A one-time Steam purchase.
- [**Tabletopia**](https://www.tabletopia.com)**:** the same idea in the browser. Free Basic plan for one game.
- [**boardgame.io**](https://boardgame.io/)**:** a proper online game with built-in bots. Free, needs JavaScript.
- [**Ludii**](https://ludii.games/)**:** a special game language plus built-in AI. Free for non-commercial use.
- [**OpenSpiel**](https://github.com/google-deepmind/open_spiel)**:** research-grade game AI, by Google DeepMind. Free, very technical.
- [**Google Colab**](https://colab.research.google.com)**:** paste Python here if the AI gives you code instead of a page. Free.

## Wrap up

If you try this, I'd love to see what you find. Share your results in a designer group, and let's learn from each other's broken games before our friends have to.