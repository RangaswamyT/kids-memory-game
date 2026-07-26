import { useState } from 'react'
import BackHome from '../components/BackHome'
import GameBuddy from '../components/GameBuddy'
import Scoreboard from '../components/Scoreboard'

const TOTAL_ROUNDS = 8
const CATEGORIES = [
  { name: 'fruits', emojis: ['🍎', '🍌', '🍇', '🍓', '🍉', '🍊'] },
  { name: 'animals', emojis: ['🐶', '🐱', '🐮', '🐷', '🐵', '🦁'] },
  { name: 'vehicles', emojis: ['🚗', '🚕', '🚌', '🚓', '🚜', '🚑'] },
  { name: 'shapes', emojis: ['⭐', '🔵', '🔺', '🟥', '❤️', '🔶'] },
  { name: 'weather', emojis: ['☀️', '☁️', '🌧️', '❄️', '⛈️', '🌈'] },
]

function shuffle(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

// Pick 3 emojis from one category and 1 from a different category (the odd one out).
function generateRound() {
  const mainIndex = Math.floor(Math.random() * CATEGORIES.length)
  const main = CATEGORIES[mainIndex]
  const others = CATEGORIES.filter((_, i) => i !== mainIndex)
  const oddCategory = others[Math.floor(Math.random() * others.length)]

  const mainPicks = shuffle(main.emojis).slice(0, 3)
  const oddPick = oddCategory.emojis[Math.floor(Math.random() * oddCategory.emojis.length)]

  const items = shuffle([
    ...mainPicks.map((emoji) => ({ emoji, odd: false })),
    { emoji: oddPick, odd: true },
  ]).map((item, i) => ({ ...item, id: i }))

  return { items }
}

export default function OddOneOut() {
  const [round, setRound] = useState(0)
  const [{ items }, setRoundData] = useState(generateRound)
  const [score, setScore] = useState(0)
  const [missedThisRound, setMissedThisRound] = useState(false)
  const [feedback, setFeedback] = useState(null) // null | 'correct' | id of the wrong pick
  const [finished, setFinished] = useState(false)

  function handleItemClick(item) {
    if (feedback === 'correct' || finished) return

    if (item.odd) {
      setFeedback('correct')
      if (!missedThisRound) setScore((s) => s + 1)

      setTimeout(() => {
        const nextRound = round + 1
        if (nextRound >= TOTAL_ROUNDS) {
          setFinished(true)
        } else {
          setRound(nextRound)
          setRoundData(generateRound())
          setMissedThisRound(false)
          setFeedback(null)
        }
      }, 800)
    } else {
      setMissedThisRound(true)
      setFeedback(item.id)
      setTimeout(() => setFeedback(null), 400)
    }
  }

  function handleRestart() {
    setRound(0)
    setRoundData(generateRound())
    setScore(0)
    setMissedThisRound(false)
    setFeedback(null)
    setFinished(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-100 to-pink-100 flex flex-col items-center py-8 px-4">
      <BackHome />
      <GameBuddy tip="Look closely - which one doesn't belong with the others? 🧐" />
      <h1 className="font-display text-4xl font-extrabold text-rose-800 mb-1">🧩 Odd One Out</h1>
      <p className="font-display text-lg text-gray-700 mb-4">
        Round {Math.min(round + 1, TOTAL_ROUNDS)} of {TOTAL_ROUNDS} · Score: {score}
      </p>

      {!finished && (
        <>
          <p className="font-display text-xl font-bold text-rose-900 mb-4">Which one doesn't belong?</p>

          <div key={round} className="animate-pop grid grid-cols-2 gap-5 mb-6">
            {items.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item)}
                className={`w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-white border-4 border-rose-200 shadow-lg flex items-center justify-center text-5xl transition-transform
                  hover:scale-105 active:scale-95
                  ${feedback === 'correct' && item.odd ? 'bg-green-200 scale-110 border-green-300' : ''}
                  ${feedback === item.id && !item.odd ? 'animate-shake bg-red-200 border-red-300' : ''}`}
              >
                {item.emoji}
              </button>
            ))}
          </div>
        </>
      )}

      {finished && (
        <div className="text-center mb-4">
          <p className="font-display text-2xl font-bold text-green-600 mb-3">
            🎉 You spotted {score} / {TOTAL_ROUNDS} right first try!
          </p>
          <button
            onClick={handleRestart}
            className="font-display bg-rose-600 hover:bg-rose-700 active:scale-95 text-white font-bold text-lg px-6 py-3 rounded-full mb-6 transition-transform"
          >
            🔄 Play Again
          </button>
          <Scoreboard game="odd-one-out" score={score} scoreLabel="Score" />
        </div>
      )}
    </div>
  )
}
