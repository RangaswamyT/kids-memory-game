# 🎮 Kids Game Hub

Five simple browser games for kids, built with **React + Tailwind CSS** on the
frontend and a tiny **Node.js + Express** backend that saves high scores.

Games included: Memory Card Match, Whack-a-Mole, Simon Says, Math Quiz, Bubble Pop.

## How it's organized

```
kids-memory-game/
├── client/              React app (what the player sees)
│   ├── index.html        The one real HTML page
│   └── src/
│       ├── main.jsx       Starting point of the app
│       ├── App.jsx        Defines which page shows for which URL
│       ├── api.js         Talks to the backend (fetch score / save score)
│       ├── components/    Small pieces reused by every game
│       └── pages/         One file per game (+ Home.jsx menu)
└── server/              Node.js backend (saves high scores)
    ├── index.js           The whole server
    └── data/scores.json   Where scores are stored (plain JSON file)
```

## Running it locally on port 7000

```bash
npm run setup   # installs dependencies for both client and server (only once)
npm start       # builds the React app, then starts the server
```

Open **http://localhost:7000** in your browser. That's it — one server, one port,
serving both the game pages and the score API.

(During active development you can instead run `npm run dev --prefix client`
for instant hot-reload, and `npm start --prefix server` in another terminal.)

## How the HTML works

There is only **one** HTML file: [`client/index.html`](client/index.html). It's
almost empty — just a `<div id="root"></div>` and a `<script>` tag loading
`main.jsx`. React takes over from there and builds all the actual page content
(cards, buttons, colors, everything) using JavaScript. This is called a
**Single Page Application (SPA)**: the browser never reloads a new HTML file
when you click between games — React just swaps out what's inside `#root`.

## How the JavaScript works

- **`main.jsx`** — finds `#root` in the HTML and tells React to render `<App />`
  inside it, wrapped in a `BrowserRouter` (this is what lets us have URLs like
  `/memory-match` without a real page reload).
- **`App.jsx`** — a simple map of "if the URL is `/whack-a-mole`, show the
  `WhackAMole` component." Each game is its own component/file.
- **`pages/*.jsx`** — one file per game. Each uses React's `useState` to
  remember things like score, time left, or which cards are flipped, and
  `useEffect` to run timers (like a countdown clock or a mole that jumps
  around). When the player clicks something, a function runs, updates the
  state, and React automatically re-draws the screen to match.
- **`components/Scoreboard.jsx`** — shared by every game. It fetches the top
  10 scores from the server (`GET /api/scores/<game>`) and lets the player
  type their name to save a new score (`POST /api/scores/<game>`).
- **`api.js`** — the only file that actually calls `fetch()`. Every other file
  just imports `getScores`/`submitScore` from here instead of writing fetch
  calls everywhere.
- **`server/index.js`** — the Node backend. It's an Express app with two API
  routes (get scores / save a score) that read and write a plain
  `data/scores.json` file — no real database needed for a project this size.
  It also serves the built React app, so both frontend and backend live on
  the same `http://localhost:7000`.

## Scoring per game

| Game | What counts as the score |
|---|---|
| Memory Card Match | Starts at 1000, minus 10 per move and 2 per second — fewer moves & faster time = higher score |
| Whack-a-Mole | Number of moles hit in 30 seconds |
| Simon Says | Number of rounds (pattern length) completed before a mistake |
| Math Quiz | Number of correct answers out of 10, × 10 |
| Bubble Pop | Number of bubbles popped in 30 seconds |
