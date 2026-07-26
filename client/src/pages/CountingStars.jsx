import { useState } from 'react'
import BackHome from '../components/BackHome'
import GameBuddy from '../components/GameBuddy'
import LevelSelect from '../components/LevelSelect'
import Scoreboard from '../components/Scoreboard'

const ROUNDS_PER_LEVEL = 6
const LEVEL_CONFIG = {
  1: { min: 1, max: 5, choiceCount: 3 },
  2: { min: 1, max: 9, choiceCount: 4 },
  3: { min: 5, max: 15, choiceCount: 4 },
}

function shuffle(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

// Pick a random star count within the level's range, plus nearby wrong
// numbers (also within range) to use as answer choices.
function generateRound(level) {
  const { min, max, choiceCount } = LEVEL_CONFIG[level]
  const count = Math.floor(Math.random() * (max - min + 1)) + min
  const choices = new Set([count])
  while (choices.size < choiceCount) {
    const wrong = count + Math.floor(Math.random() * 7) - 3
    if (wrong >= min && wrong <= max) choices.add(wrong)
  }
  return { count, choices: shuffle([...choices]) }
}

export default function CountingStars() {
  const [level, setLevel] = useState(null)
  const [round, setRound] = useState(0)
  const [roundData, setRoundData] = useState(null)
  const [score, setScore] = useState(0)
  const [missedThisRound, setMissedThisRound] = useState(false)
  const [feedback, setFeedback] = useState(null) // null | 'correct' | the wrong number just picked
  const [finished, setFinished] = useState(false)

  function handleSelectLevel(chosenLevel) {
    setLevel(chosenLevel)
    setRound(0)
    setRoundData(generateRound(chosenLevel))
    setScore(0)
    setMissedThisRound(false)
    setFeedback(null)
    setFinished(false)
  }

  function handleChoiceClick(choice) {
    if (feedback === 'correct' || finished) return

    if (choice === roundData.count) {
      setFeedback('correct')
      if (!missedThisRound) setScore((s) => s + 1)

      setTimeout(() => {
        const nextRound = round + 1
        if (nextRound >= ROUNDS_PER_LEVEL) {
          setFinished(true)
        } else {
          setRound(nextRound)
          setRoundData(generateRound(level))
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

  function handleChangeLevel() {
    setLevel(null)
    setFinished(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-violet-100 to-purple-100 flex flex-col items-center py-8 px-4">
      <BackHome />
      <GameBuddy tip="Count all the stars, then tap the matching number! ⭐" />
      <h1 className="font-display text-4xl font-extrabold text-violet-800 mb-1">⭐ Counting Stars</h1>

      {level == null && <LevelSelect onSelect={handleSelectLevel} accent="text-violet-800" />}

      {level != null && !finished && roundData && (
        <>
          <p className="font-display text-lg text-gray-700 mb-4">
            Level {level} · Round {Math.min(round + 1, ROUNDS_PER_LEVEL)} of {ROUNDS_PER_LEVEL} · Score: {score}
          </p>
          <p className="font-display text-xl font-bold text-violet-900 mb-2">How many stars do you see?</p>
          <div key={round} className="animate-pop flex flex-wrap justify-center gap-2 max-w-xs mb-6 text-5xl">
            {Array.from({ length: roundData.count }).map((_, i) => (
              <span key={i}>⭐</span>
            ))}
          </div>

          <div className="grid grid-cols-4 gap-3 mb-6">
            {roundData.choices.map((choice) => (
              <button
                key={choice}
                onClick={() => handleChoiceClick(choice)}
                className={`font-display w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-4 border-white shadow-lg bg-white text-2xl font-extrabold text-violet-800 transition-transform
                  hover:scale-105 active:scale-95
                  ${feedback === 'correct' && choice === roundData.count ? 'bg-green-300 scale-110' : ''}
                  ${feedback === choice && choice !== roundData.count ? 'animate-shake bg-red-200' : ''}`}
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
            🎉 You counted {score} / {ROUNDS_PER_LEVEL} right first try!
          </p>
          <div className="flex gap-3 justify-center mb-6">
            <button
              onClick={() => handleSelectLevel(level)}
              className="font-display bg-violet-600 hover:bg-violet-700 active:scale-95 text-white font-bold text-lg px-6 py-3 rounded-full transition-transform"
            >
              🔄 Play Again
            </button>
            <button
              onClick={handleChangeLevel}
              className="font-display bg-white hover:bg-violet-50 active:scale-95 text-violet-700 font-bold text-lg px-6 py-3 rounded-full border-4 border-violet-200 transition-transform"
            >
              🎚️ Change Level
            </button>
          </div>
          <Scoreboard game={`counting-stars-l${level}`} score={score} scoreLabel="Score" />
        </div>
      )}
    </div>
  )
}
