import { useEffect, useState } from 'react'
import BackHome from '../components/BackHome'
import GameBuddy from '../components/GameBuddy'
import Scoreboard from '../components/Scoreboard'

const HOLE_COUNT = 9
const GAME_LENGTH = 30 // seconds
const MOLE_SPEED_MS = 800 // how often the mole jumps to a new hole

export default function WhackAMole() {
  const [molePosition, setMolePosition] = useState(-1) // -1 = mole hidden
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(GAME_LENGTH)
  const [isPlaying, setIsPlaying] = useState(false)

  // Move the mole to a random hole every MOLE_SPEED_MS while playing.
  useEffect(() => {
    if (!isPlaying) return
    const moveMole = setInterval(() => {
      setMolePosition(Math.floor(Math.random() * HOLE_COUNT))
    }, MOLE_SPEED_MS)
    return () => clearInterval(moveMole)
  }, [isPlaying])

  // Countdown the game clock while playing.
  useEffect(() => {
    if (!isPlaying) return
    if (timeLeft <= 0) {
      setIsPlaying(false)
      setMolePosition(-1)
      return
    }
    const countdown = setInterval(() => setTimeLeft((t) => t - 1), 1000)
    return () => clearInterval(countdown)
  }, [isPlaying, timeLeft])

  function handleStart() {
    setScore(0)
    setTimeLeft(GAME_LENGTH)
    setIsPlaying(true)
    setMolePosition(Math.floor(Math.random() * HOLE_COUNT))
  }

  function handleHoleClick(index) {
    if (!isPlaying) return
    if (index === molePosition) {
      setScore((s) => s + 1)
      setMolePosition(-1) // hide until the next interval tick
    }
  }

  const isGameOver = !isPlaying && timeLeft === 0

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-100 to-orange-100 flex flex-col items-center py-8 px-4">
      <BackHome />
      <GameBuddy tip="Tap the mole as soon as it pops up! 🔨" />
      <h1 className="text-3xl font-extrabold text-orange-800 mb-1">🔨 Whack-a-Mole</h1>
      <p className="text-gray-600 mb-4">Score: {score} · Time left: {timeLeft}s</p>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {Array.from({ length: HOLE_COUNT }).map((_, index) => (
          <button
            key={index}
            onClick={() => handleHoleClick(index)}
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-amber-800 flex items-center justify-center text-4xl overflow-hidden shadow-inner"
          >
            {index === molePosition ? '🐹' : ''}
          </button>
        ))}
      </div>

      {!isPlaying && (
        <button
          onClick={handleStart}
          className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-5 py-2 rounded-full mb-6"
        >
          {isGameOver ? '🔄 Play Again' : '▶ Start Game'}
        </button>
      )}

      {isGameOver && (
        <div className="text-center mb-4">
          <p className="text-2xl font-bold text-green-600 mb-3">⏰ Time's up!</p>
          <Scoreboard game="whack-a-mole" score={score} scoreLabel="Moles hit" />
        </div>
      )}
    </div>
  )
}
