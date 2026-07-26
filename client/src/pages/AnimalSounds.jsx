import { useState } from 'react'
import BackHome from '../components/BackHome'
import GameBuddy from '../components/GameBuddy'
import LevelSelect from '../components/LevelSelect'
import Scoreboard from '../components/Scoreboard'

const ROUNDS_PER_LEVEL = 6
const ANIMALS = [
  { emoji: '🐄', sound: 'Moo' },
  { emoji: '🐶', sound: 'Woof' },
  { emoji: '🐱', sound: 'Meow' },
  { emoji: '🦆', sound: 'Quack' },
  { emoji: '🐑', sound: 'Baa' },
  { emoji: '🐷', sound: 'Oink' },
  { emoji: '🦁', sound: 'Roar' },
  { emoji: '🐔', sound: 'Cluck' },
  { emoji: '🐸', sound: 'Ribbit' },
  { emoji: '🐴', sound: 'Neigh' },
]
const LEVEL_CONFIG = {
  1: { pool: ANIMALS.slice(0, 4), choiceCount: 2 },
  2: { pool: ANIMALS, choiceCount: 3 },
  3: { pool: ANIMALS, choiceCount: 4 },
}

function shuffle(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

// Pick a random animal from the level's pool, plus enough wrong sounds
// from the same pool to fill out the answer choices.
function generateRound(level) {
  const { pool, choiceCount } = LEVEL_CONFIG[level]
  const animal = pool[Math.floor(Math.random() * pool.length)]
  const others = pool.filter((a) => a.sound !== animal.sound)
  const wrongSounds = shuffle(others).slice(0, choiceCount - 1).map((a) => a.sound)
  const choices = shuffle([animal.sound, ...wrongSounds])
  return { animal, choices }
}

export default function AnimalSounds() {
  const [level, setLevel] = useState(null)
  const [round, setRound] = useState(0)
  const [roundData, setRoundData] = useState(null)
  const [score, setScore] = useState(0)
  const [missedThisRound, setMissedThisRound] = useState(false)
  const [feedback, setFeedback] = useState(null) // null | 'correct' | the wrong sound just picked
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

  function handleChoiceClick(sound) {
    if (feedback === 'correct' || finished) return
    const { animal } = roundData

    if (sound === animal.sound) {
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
      }, 900)
    } else {
      setMissedThisRound(true)
      setFeedback(sound)
      setTimeout(() => setFeedback(null), 400)
    }
  }

  function handleChangeLevel() {
    setLevel(null)
    setFinished(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-lime-100 to-green-100 flex flex-col items-center py-8 px-4">
      <BackHome />
      <GameBuddy tip="Tap the sound this animal makes! 🐄" />
      <h1 className="font-display text-4xl font-extrabold text-green-800 mb-1">🐄 Animal Sounds</h1>

      {level == null && <LevelSelect onSelect={handleSelectLevel} accent="text-green-800" />}

      {level != null && !finished && roundData && (
        <>
          <p className="font-display text-lg text-gray-700 mb-4">
            Level {level} · Round {Math.min(round + 1, ROUNDS_PER_LEVEL)} of {ROUNDS_PER_LEVEL} · Score: {score}
          </p>
          <p className="font-display text-xl font-bold text-green-900 mb-2">What does this animal say?</p>
          <div key={round} className="text-8xl animate-pop mb-6 drop-shadow">{roundData.animal.emoji}</div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 w-full max-w-md">
            {roundData.choices.map((sound) => (
              <button
                key={sound}
                onClick={() => handleChoiceClick(sound)}
                className={`font-display text-xl font-bold py-4 rounded-2xl border-4 border-white shadow-lg bg-white text-green-800 transition-transform
                  hover:scale-105 active:scale-95
                  ${feedback === 'correct' && sound === roundData.animal.sound ? 'bg-green-300 scale-110' : ''}
                  ${feedback === sound && sound !== roundData.animal.sound ? 'animate-shake bg-red-200' : ''}`}
              >
                {sound}
              </button>
            ))}
          </div>
        </>
      )}

      {finished && (
        <div className="text-center mb-4">
          <p className="font-display text-2xl font-bold text-green-600 mb-3">
            🎉 You got {score} / {ROUNDS_PER_LEVEL} right first try!
          </p>
          <div className="flex gap-3 justify-center mb-6">
            <button
              onClick={() => handleSelectLevel(level)}
              className="font-display bg-green-600 hover:bg-green-700 active:scale-95 text-white font-bold text-lg px-6 py-3 rounded-full transition-transform"
            >
              🔄 Play Again
            </button>
            <button
              onClick={handleChangeLevel}
              className="font-display bg-white hover:bg-green-50 active:scale-95 text-green-700 font-bold text-lg px-6 py-3 rounded-full border-4 border-green-200 transition-transform"
            >
              🎚️ Change Level
            </button>
          </div>
          <Scoreboard game={`animal-sounds-l${level}`} score={score} scoreLabel="Score" />
        </div>
      )}
    </div>
  )
}
