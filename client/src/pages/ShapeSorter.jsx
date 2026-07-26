import { useState } from 'react'
import BackHome from '../components/BackHome'
import Scoreboard from '../components/Scoreboard'

const TOTAL_ROUNDS = 8
const SHAPES = [
  { key: 'star', emoji: '⭐', name: 'Star' },
  { key: 'circle', emoji: '🔵', name: 'Circle' },
  { key: 'triangle', emoji: '🔺', name: 'Triangle' },
  { key: 'square', emoji: '🟥', name: 'Square' },
]

function randomShape() {
  return SHAPES[Math.floor(Math.random() * SHAPES.length)]
}

export default function ShapeSorter() {
  const [round, setRound] = useState(0)
  const [target, setTarget] = useState(randomShape)
  const [score, setScore] = useState(0)
  const [missedThisRound, setMissedThisRound] = useState(false)
  const [feedback, setFeedback] = useState(null) // null | 'correct' | the wrong basket key just picked
  const [finished, setFinished] = useState(false)

  function handleBasketClick(shapeKey) {
    if (feedback === 'correct' || finished) return

    if (shapeKey === target.key) {
      setFeedback('correct')
      if (!missedThisRound) setScore((s) => s + 1)

      setTimeout(() => {
        const nextRound = round + 1
        if (nextRound >= TOTAL_ROUNDS) {
          setFinished(true)
        } else {
          setRound(nextRound)
          setTarget(randomShape())
          setMissedThisRound(false)
          setFeedback(null)
        }
      }, 700)
    } else {
      setMissedThisRound(true)
      setFeedback(shapeKey)
      setTimeout(() => setFeedback(null), 400)
    }
  }

  function handleRestart() {
    setRound(0)
    setTarget(randomShape())
    setScore(0)
    setMissedThisRound(false)
    setFeedback(null)
    setFinished(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-100 to-amber-100 flex flex-col items-center py-8 px-4">
      <BackHome />
      <h1 className="font-display text-4xl font-extrabold text-orange-800 mb-1">🔺 Shape Sorter</h1>
      <p className="font-display text-lg text-gray-700 mb-4">
        Round {Math.min(round + 1, TOTAL_ROUNDS)} of {TOTAL_ROUNDS} · Score: {score}
      </p>

      {!finished && (
        <>
          <p className="font-display text-xl font-bold text-orange-900 mb-2">Sort this shape into the right basket!</p>
          <div key={round} className="text-8xl animate-pop mb-6 drop-shadow">{target.emoji}</div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            {SHAPES.map((shape) => (
              <button
                key={shape.key}
                onClick={() => handleBasketClick(shape.key)}
                className={`flex flex-col items-center gap-1 bg-white border-4 border-amber-200 rounded-3xl shadow-lg px-4 py-4 transition-transform
                  hover:scale-105 active:scale-95
                  ${feedback === 'correct' && shape.key === target.key ? 'bg-green-200 scale-110' : ''}
                  ${feedback === shape.key && shape.key !== target.key ? 'animate-shake bg-red-200' : ''}`}
              >
                <span className="text-4xl">🧺</span>
                <span className="text-2xl">{shape.emoji}</span>
                <span className="font-display text-sm font-bold text-amber-900">{shape.name}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {finished && (
        <div className="text-center mb-4">
          <p className="font-display text-2xl font-bold text-green-600 mb-3">
            🎉 You sorted {score} / {TOTAL_ROUNDS} right first try!
          </p>
          <button
            onClick={handleRestart}
            className="font-display bg-orange-600 hover:bg-orange-700 active:scale-95 text-white font-bold text-lg px-6 py-3 rounded-full mb-6 transition-transform"
          >
            🔄 Play Again
          </button>
          <Scoreboard game="shape-sorter" score={score} scoreLabel="Score" />
        </div>
      )}
    </div>
  )
}
