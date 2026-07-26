import { useEffect, useState } from 'react'
import { getScores, submitScore } from '../api'

const MEDALS = ['🥇', '🥈', '🥉']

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
    <div className="font-display bg-white rounded-3xl border-4 border-purple-100 shadow-lg p-5 w-full max-w-sm mx-auto">
      <h3 className="text-xl font-extrabold text-purple-700 mb-3">🏆 Top Scores</h3>

      {score != null && !saved && (
        <form onSubmit={handleSave} className="flex gap-2 mb-4">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            maxLength={20}
            className="flex-1 border-2 border-purple-200 rounded-full px-4 py-2 text-base focus:outline-none focus:ring-4 focus:ring-purple-300"
          />
          <button
            type="submit"
            className="bg-purple-600 hover:bg-purple-700 active:scale-95 text-white font-bold px-4 py-2 rounded-full transition-transform whitespace-nowrap"
          >
            Save: {score}
          </button>
        </form>
      )}

      {saved && (
        <p className="text-green-600 font-bold text-lg mb-4 animate-bounce-in">Saved! 🎉</p>
      )}

      <ol className="space-y-2">
        {scores.length === 0 && (
          <li className="text-gray-400 text-base">No scores yet — be the first! 🌟</li>
        )}
        {scores.map((s, i) => (
          <li
            key={i}
            className="flex justify-between items-center text-base bg-purple-50 rounded-2xl px-4 py-2"
          >
            <span className="font-semibold">{MEDALS[i] || `${i + 1}.`} {s.name}</span>
            <span className="font-extrabold text-purple-700">{s.score}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
