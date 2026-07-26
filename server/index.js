// This is the whole backend. It does two jobs:
//   1. A tiny JSON "database" API for saving/reading game high scores.
//   2. Serving the built React app (the client/dist folder) to the browser.
// Because both live on the same server, everything runs from one URL:
// http://localhost:7000

import express from 'express'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs/promises'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PORT = process.env.PORT || 7000
const SCORES_FILE = path.join(__dirname, 'data', 'scores.json')
const CLIENT_DIST = path.join(__dirname, '..', 'client', 'dist')

const app = express()
app.use(cors())
app.use(express.json())

// Read the scores file from disk. If it doesn't exist yet, start empty.
async function readScores() {
  try {
    const raw = await fs.readFile(SCORES_FILE, 'utf-8')
    return JSON.parse(raw)
  } catch {
    return {}
  }
}

async function writeScores(allScores) {
  await fs.writeFile(SCORES_FILE, JSON.stringify(allScores, null, 2))
}

// GET /api/scores/memory-match -> top 10 scores for that one game
app.get('/api/scores/:game', async (req, res) => {
  const allScores = await readScores()
  const gameScores = allScores[req.params.game] || []
  res.json(gameScores)
})

// POST /api/scores/memory-match { name, score } -> save it, return new top 10
app.post('/api/scores/:game', async (req, res) => {
  const { name, score } = req.body
  if (!name || typeof score !== 'number') {
    return res.status(400).json({ error: 'name and score are required' })
  }

  const allScores = await readScores()
  const gameScores = allScores[req.params.game] || []

  gameScores.push({ name: String(name).slice(0, 20), score })
  gameScores.sort((a, b) => b.score - a.score) // highest score first
  allScores[req.params.game] = gameScores.slice(0, 10) // keep top 10 only

  await writeScores(allScores)
  res.json(allScores[req.params.game])
})

// Serve the built React app for every other request.
app.use(express.static(CLIENT_DIST))
app.get('/*splat', (req, res) => {
  res.sendFile(path.join(CLIENT_DIST, 'index.html'))
})

app.listen(PORT, () => {
  console.log(`Kids Game Hub running at http://localhost:${PORT}`)
})
