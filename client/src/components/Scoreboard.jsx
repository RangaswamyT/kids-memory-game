import { useEffect, useState } from 'react'
import { getScores, submitScore } from '../api'

// Reusable leaderboard box used by every game.
// It shows the top scores for that game, and lets the player type
// their name and save their latest score.
//
// Props:
//   game       - short id like "memory-match" (used as the key on the server)
//   score      - the score the player just got (null if no score yet)
//   scoreLabel - text shown before the number, e.g. "Score" or "Moles hit"
export default function Scoreboard({ game, score, scoreLabel = 'Score' }) {
  const [scores, setScores] = useState([])
  const [name, setName] = useState('')
  const [saved, setSaved] = useState(false)

  // Load the current leaderboard whenever this game's page opens.
  useEffect(() => {
    getScores(game).then(setScores)
  }, [game])

  async function handleSave(e) {
    e.preventDefault()
    if (!name.trim() || score == null) return
    const updated = await submitScore(game, name.trim(), score)
    setScores(updated)
    setSaved(true)
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 w-full max-w-sm mx-auto">
      <h3 className="text-lg font-bold text-purple-700 mb-2">🏆 Top Scores</h3>

      {score != null && !saved && (
        <form onSubmit={handleSave} className="flex gap-2 mb-3">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            maxLength={20}
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
          <button
            type="submit"
            className="bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold px-3 py-2 rounded-lg"
          >
            Save {scoreLabel}: {score}
          </button>
        </form>
      )}

      {saved && (
        <p className="text-green-600 text-sm mb-3">Saved! 🎉</p>
      )}

      <ol className="space-y-1">
        {scores.length === 0 && (
          <li className="text-gray-400 text-sm">No scores yet — be the first!</li>
        )}
        {scores.map((s, i) => (
          <li
            key={i}
            className="flex justify-between text-sm bg-purple-50 rounded-lg px-3 py-1"
          >
            <span>{i + 1}. {s.name}</span>
            <span className="font-semibold">{s.score}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
