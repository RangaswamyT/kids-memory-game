import { useState } from 'react'
import BackHome from '../components/BackHome'
import GameBuddy from '../components/GameBuddy'
import Scoreboard from '../components/Scoreboard'

const TOTAL_ROUNDS = 8
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
const TILE_COLORS = ['bg-red-400', 'bg-blue-400', 'bg-yellow-400', 'bg-green-400', 'bg-purple-400', 'bg-pink-400']

function shuffle(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

// Pick a target letter, plus 5 other unique letters to fill out the tiles.
function generateRound() {
  const target = LETTERS[Math.floor(Math.random() * LETTERS.length)]
  const pool = new Set([target])
  while (pool.size < 6) {
    pool.add(LETTERS[Math.floor(Math.random() * LETTERS.length)])
  }
  const tiles = shuffle([...pool]).map((letter) => ({
    letter,
    color: TILE_COLORS[Math.floor(Math.random() * TILE_COLORS.length)],
  }))
  return { target, tiles }
}

export default function LetterHunt() {
  const [round, setRound] = useState(0)
  const [{ target, tiles }, setRoundData] = useState(generateRound)
  const [score, setScore] = useState(0)
  const [missedThisRound, setMissedThisRound] = useState(false)
  const [shakeLetter, setShakeLetter] = useState(null)
  const [foundLetter, setFoundLetter] = useState(null)
  const [finished, setFinished] = useState(false)

  function handleTileClick(letter) {
    if (foundLetter != null || finished) return

    if (letter === target) {
      setFoundLetter(letter)
      if (!missedThisRound) setScore((s) => s + 1)

      setTimeout(() => {
        const nextRound = round + 1
        if (nextRound >= TOTAL_ROUNDS) {
          setFinished(true)
        } else {
          setRound(nextRound)
          setRoundData(generateRound())
          setMissedThisRound(false)
          setFoundLetter(null)
        }
      }, 700)
    } else {
      setMissedThisRound(true)
      setShakeLetter(letter)
      setTimeout(() => setShakeLetter(null), 400)
    }
  }

  function handleRestart() {
    setRound(0)
    setRoundData(generateRound())
    setScore(0)
    setMissedThisRound(false)
    setShakeLetter(null)
    setFoundLetter(null)
    setFinished(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-100 to-cyan-100 flex flex-col items-center py-8 px-4">
      <BackHome />
      <GameBuddy tip="Find the letter I say! Great for learning the ABCs! 🔤" />
      <h1 className="font-display text-4xl font-extrabold text-teal-800 mb-1">🔤 Letter Hunt</h1>
      <p className="font-display text-lg text-gray-700 mb-4">
        Round {Math.min(round + 1, TOTAL_ROUNDS)} of {TOTAL_ROUNDS} · Score: {score}
      </p>

      {!finished && (
        <>
          <p key={round} className="font-display animate-pop text-2xl font-bold text-teal-900 mb-4">
            🔍 Find the letter {target}!
          </p>

          <div className="grid grid-cols-3 gap-4 mb-6">
            {tiles.map((t) => (
              <button
                key={t.letter}
                onClick={() => handleTileClick(t.letter)}
                className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl ${t.color} border-4 border-white shadow-lg flex items-center justify-center text-3xl font-display font-extrabold text-white transition-transform
                  ${foundLetter === t.letter ? 'scale-0' : 'hover:scale-110 active:scale-95'}
                  ${shakeLetter === t.letter ? 'animate-shake' : ''}`}
              >
                {t.letter}
              </button>
            ))}
          </div>
        </>
      )}

      {finished && (
        <div className="text-center mb-4">
          <p className="font-display text-2xl font-bold text-green-600 mb-3">
            🎉 You found {score} / {TOTAL_ROUNDS} first try!
          </p>
          <button
            onClick={handleRestart}
            className="font-display bg-teal-600 hover:bg-teal-700 active:scale-95 text-white font-bold text-lg px-6 py-3 rounded-full mb-6 transition-transform"
          >
            🔄 Play Again
          </button>
          <Scoreboard game="letter-hunt" score={score} scoreLabel="Found" />
        </div>
      )}
    </div>
  )
}
