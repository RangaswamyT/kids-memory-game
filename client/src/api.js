// Small helper functions that talk to our Node/Express backend.
// Every game calls these two functions to read and save high scores.

// Ask the server for the top scores of one game (e.g. "memory-match").
export async function getScores(game) {
  const res = await fetch(`/api/scores/${game}`)
  if (!res.ok) return []
  return res.json()
}

// Send a new score to the server to be saved.
export async function submitScore(game, name, score) {
  const res = await fetch(`/api/scores/${game}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, score }),
  })
  if (!res.ok) return []
  return res.json()
}
