import { useState } from 'react'
import BackHome from '../components/BackHome'
import GameBuddy from '../components/GameBuddy'
import LevelSelect from '../components/LevelSelect'
import Scoreboard from '../components/Scoreboard'

const ROUNDS_PER_LEVEL = 6
const ALL_SHAPES = [
  { key: 'star', emoji: '⭐', name: 'Star' },
  { key: 'circle', emoji: '🔵', name: 'Circle' },
  { key: 'triangle', emoji: '🔺', name: 'Triangle' },
  { key: 'square', emoji: '🟥', name: 'Square' },
  { key: 'heart', emoji: '❤️', name: 'Heart' },
  { key: 'diamond', emoji: '🔶', name: 'Diamond' },
]
const LEVEL_CONFIG = {
  1: ALL_SHAPES.slice(0, 2),
  2: ALL_SHAPES.slice(0, 4),
  3: ALL_SHAPES,
}
const BASKET_GRID_COLS = {
  2: 'grid-cols-2',
  4: 'grid-cols-2 sm:grid-cols-4',
  6: 'grid-cols-3 sm:grid-cols-6',
}

function randomShape(shapes) {
  return shapes[Math.floor(Math.random() * shapes.length)]
}

export default function ShapeSorter() {
  const [level, setLevel] = useState(null)
  const [round, setRound] = useState(0)
  const [target, setTarget] = useState(null)
  const [score, setScore] = useState(0)
  const [missedThisRound, setMissedThisRound] = useState(false)
  const [feedback, setFeedback] = useState(null) // null | 'correct' | the wrong basket key just picked
  const [finished, setFinished] = useState(false)

  const shapes = level ? LEVEL_CONFIG[level] : []

  function handleSelectLevel(chosenLevel) {
    setLevel(chosenLevel)
    setRound(0)
    setTarget(randomShape(LEVEL_CONFIG[chosenLevel]))
    setScore(0)
    setMissedThisRound(false)
    setFeedback(null)
    setFinished(false)
  }

  function handleBasketClick(shapeKey) {
    if (feedback === 'correct' || finished) return

    if (shapeKey === target.key) {
      setFeedback('correct')
      if (!missedThisRound) setScore((s) => s + 1)

      setTimeout(() => {
        const nextRound = round + 1
        if (nextRound >= ROUNDS_PER_LEVEL) {
          setFinished(true)
        } else {
          setRound(nextRound)
          setTarget(randomShape(shapes))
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

  function handleChangeLevel() {
    setLevel(null)
    setFinished(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-100 to-amber-100 flex flex-col items-center py-8 px-4">
      <BackHome />
      <GameBuddy tip="Sort each shape into the basket that matches! 🔺" />
      <h1 className="font-display text-4xl font-extrabold text-orange-800 mb-1">🔺 Shape Sorter</h1>

      {level == null && <LevelSelect onSelect={handleSelectLevel} accent="text-orange-800" />}

      {level != null && !finished && target && (
        <>
          <p className="font-display text-lg text-gray-700 mb-4">
            Level {level} · Round {Math.min(round + 1, ROUNDS_PER_LEVEL)} of {ROUNDS_PER_LEVEL} · Score: {score}
          </p>
          <p className="font-display text-xl font-bold text-orange-900 mb-2">Sort this shape into the right basket!</p>
          <div key={round} className="text-8xl animate-pop mb-6 drop-shadow">{target.emoji}</div>

          <div className={`grid ${BASKET_GRID_COLS[shapes.length]} gap-4 mb-6`}>
            {shapes.map((shape) => (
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
            🎉 You sorted {score} / {ROUNDS_PER_LEVEL} right first try!
          </p>
          <div className="flex gap-3 justify-center mb-6">
            <button
              onClick={() => handleSelectLevel(level)}
              className="font-display bg-orange-600 hover:bg-orange-700 active:scale-95 text-white font-bold text-lg px-6 py-3 rounded-full transition-transform"
            >
              🔄 Play Again
            </button>
            <button
              onClick={handleChangeLevel}
              className="font-display bg-white hover:bg-orange-50 active:scale-95 text-orange-700 font-bold text-lg px-6 py-3 rounded-full border-4 border-orange-200 transition-transform"
            >
              🎚️ Change Level
            </button>
          </div>
          <Scoreboard game={`shape-sorter-l${level}`} score={score} scoreLabel="Score" />
        </div>
      )}
    </div>
  )
}
