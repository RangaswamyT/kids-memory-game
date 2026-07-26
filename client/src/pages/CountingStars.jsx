import { useState } from 'react'
import BackHome from '../components/BackHome'
import Scoreboard from '../components/Scoreboard'

const TOTAL_ROUNDS = 8
const MIN_STARS = 1
const MAX_STARS = 9

function shuffle(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

// Pick a random star count, plus 3 nearby wrong numbers as answer choices.
function generateRound() {
  const count = Math.floor(Math.random() * (MAX_STARS - MIN_STARS + 1)) + MIN_STARS
  const choices = new Set([count])
  while (choices.size < 4) {
    const wrong = count + Math.floor(Math.random() * 5) - 2
    if (wrong >= MIN_STARS && wrong <= MAX_STARS) choices.add(wrong)
  }
  return { count, choices: shuffle([...choices]) }
}

export default function CountingStars() {
  const [round, setRound] = useState(0)
  const [{ count, choices }, setRoundData] = useState(generateRound)
  const [score, setScore] = useState(0)
  const [missedThisRound, setMissedThisRound] = useState(false)
  const [feedback, setFeedback] = useState(null) // null | 'correct' | the wrong number just picked
  const [finished, setFinished] = useState(false)

  function handleChoiceClick(choice) {
    if (feedback === 'correct' || finished) return

    if (choice === count) {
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
      }, 700)
    } else {
      setMissedThisRound(true)
      setFeedback(choice)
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
    <div className="min-h-screen bg-gradient-to-b from-violet-100 to-purple-100 flex flex-col items-center py-8 px-4">
      <BackHome />
      <h1 className="font-display text-4xl font-extrabold text-violet-800 mb-1">⭐ Counting Stars</h1>
      <p className="font-display text-lg text-gray-700 mb-4">
        Round {Math.min(round + 1, TOTAL_ROUNDS)} of {TOTAL_ROUNDS} · Score: {score}
      </p>

      {!finished && (
        <>
          <p className="font-display text-xl font-bold text-violet-900 mb-2">How many stars do you see?</p>
          <div key={round} className="animate-pop flex flex-wrap justify-center gap-2 max-w-xs mb-6 text-5xl">
            {Array.from({ length: count }).map((_, i) => (
              <span key={i}>⭐</span>
            ))}
          </div>

          <div className="grid grid-cols-4 gap-3 mb-6">
            {choices.map((choice) => (
              <button
                key={choice}
                onClick={() => handleChoiceClick(choice)}
                className={`font-display w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-4 border-white shadow-lg bg-white text-2xl font-extrabold text-violet-800 transition-transform
                  hover:scale-105 active:scale-95
                  ${feedback === 'correct' && choice === count ? 'bg-green-300 scale-110' : ''}
                  ${feedback === choice && choice !== count ? 'animate-shake bg-red-200' : ''}`}
              >
                {choice}
              </button>
            ))}
          </div>
        </>
      )}

      {finished && (
        <div className="text-center mb-4">
          <p className="font-display text-2xl font-bold text-green-600 mb-3">
            🎉 You counted {score} / {TOTAL_ROUNDS} right first try!
          </p>
          <button
            onClick={handleRestart}
            className="font-display bg-violet-600 hover:bg-violet-700 active:scale-95 text-white font-bold text-lg px-6 py-3 rounded-full mb-6 transition-transform"
          >
            🔄 Play Again
          </button>
          <Scoreboard game="counting-stars" score={score} scoreLabel="Score" />
        </div>
      )}
    </div>
  )
}
