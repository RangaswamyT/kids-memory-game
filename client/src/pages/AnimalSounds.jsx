import { useState } from 'react'
import BackHome from '../components/BackHome'
import Scoreboard from '../components/Scoreboard'

const TOTAL_ROUNDS = 8
const ANIMALS = [
  { emoji: '🐄', sound: 'Moo' },
  { emoji: '🐶', sound: 'Woof' },
  { emoji: '🐱', sound: 'Meow' },
  { emoji: '🐑', sound: 'Baa' },
  { emoji: '🦆', sound: 'Quack' },
  { emoji: '🐷', sound: 'Oink' },
  { emoji: '🦁', sound: 'Roar' },
  { emoji: '🐔', sound: 'Cluck' },
  { emoji: '🐸', sound: 'Ribbit' },
  { emoji: '🐴', sound: 'Neigh' },
]

function shuffle(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

// Pick a random animal, plus two other sounds to use as wrong answers.
function generateRound() {
  const animal = ANIMALS[Math.floor(Math.random() * ANIMALS.length)]
  const others = ANIMALS.filter((a) => a.sound !== animal.sound)
  const wrongSounds = shuffle(others).slice(0, 2).map((a) => a.sound)
  const choices = shuffle([animal.sound, ...wrongSounds])
  return { animal, choices }
}

export default function AnimalSounds() {
  const [round, setRound] = useState(0)
  const [{ animal, choices }, setRoundData] = useState(generateRound)
  const [score, setScore] = useState(0)
  const [missedThisRound, setMissedThisRound] = useState(false)
  const [feedback, setFeedback] = useState(null) // null | 'correct' | the wrong sound just picked
  const [finished, setFinished] = useState(false)

  function handleChoiceClick(sound) {
    if (feedback === 'correct' || finished) return

    if (sound === animal.sound) {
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
      }, 900)
    } else {
      setMissedThisRound(true)
      setFeedback(sound)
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
    <div className="min-h-screen bg-gradient-to-b from-lime-100 to-green-100 flex flex-col items-center py-8 px-4">
      <BackHome />
      <h1 className="font-display text-4xl font-extrabold text-green-800 mb-1">🐄 Animal Sounds</h1>
      <p className="font-display text-lg text-gray-700 mb-4">
        Round {Math.min(round + 1, TOTAL_ROUNDS)} of {TOTAL_ROUNDS} · Score: {score}
      </p>

      {!finished && (
        <>
          <p className="font-display text-xl font-bold text-green-900 mb-2">What does this animal say?</p>
          <div key={round} className="text-8xl animate-pop mb-6 drop-shadow">{animal.emoji}</div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 w-full max-w-md">
            {choices.map((sound) => (
              <button
                key={sound}
                onClick={() => handleChoiceClick(sound)}
                className={`font-display text-xl font-bold py-4 rounded-2xl border-4 border-white shadow-lg bg-white text-green-800 transition-transform
                  hover:scale-105 active:scale-95
                  ${feedback === 'correct' && sound === animal.sound ? 'bg-green-300 scale-110' : ''}
                  ${feedback === sound && sound !== animal.sound ? 'animate-shake bg-red-200' : ''}`}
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
            🎉 You got {score} / {TOTAL_ROUNDS} right first try!
          </p>
          <button
            onClick={handleRestart}
            className="font-display bg-green-600 hover:bg-green-700 active:scale-95 text-white font-bold text-lg px-6 py-3 rounded-full mb-6 transition-transform"
          >
            🔄 Play Again
          </button>
          <Scoreboard game="animal-sounds" score={score} scoreLabel="Score" />
        </div>
      )}
    </div>
  )
}
