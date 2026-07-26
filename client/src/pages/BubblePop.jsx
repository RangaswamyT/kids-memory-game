import { useEffect, useRef, useState } from 'react'
import BackHome from '../components/BackHome'
import GameBuddy from '../components/GameBuddy'
import Scoreboard from '../components/Scoreboard'

const GAME_LENGTH = 30 // seconds
const SPAWN_EVERY_MS = 500
const BUBBLE_LIFESPAN_MS = 1800

export default function BubblePop() {
  const [bubbles, setBubbles] = useState([]) // { id, x, y, size } - x/y are % positions
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(GAME_LENGTH)
  const [isPlaying, setIsPlaying] = useState(false)
  const nextId = useRef(0)

  function spawnBubble() {
    const id = nextId.current++
    const bubble = {
      id,
      x: Math.random() * 85 + 5, // % from the left, kept away from edges
      y: Math.random() * 80 + 5, // % from the top
      size: Math.floor(Math.random() * 30) + 40, // 40-70px
    }
    setBubbles((prev) => [...prev, bubble])

    // If nobody pops it in time, it floats away on its own.
    setTimeout(() => {
      setBubbles((prev) => prev.filter((b) => b.id !== id))
    }, BUBBLE_LIFESPAN_MS)
  }

  useEffect(() => {
    if (!isPlaying) return
    const spawner = setInterval(spawnBubble, SPAWN_EVERY_MS)
    return () => clearInterval(spawner)
  }, [isPlaying])

  useEffect(() => {
    if (!isPlaying) return
    if (timeLeft <= 0) {
      setIsPlaying(false)
      setBubbles([])
      return
    }
    const countdown = setInterval(() => setTimeLeft((t) => t - 1), 1000)
    return () => clearInterval(countdown)
  }, [isPlaying, timeLeft])

  function handleStart() {
    setScore(0)
    setTimeLeft(GAME_LENGTH)
    setBubbles([])
    setIsPlaying(true)
  }

  function handlePop(id) {
    setBubbles((prev) => prev.filter((b) => b.id !== id))
    setScore((s) => s + 1)
  }

  const isGameOver = !isPlaying && timeLeft === 0

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-100 to-blue-100 flex flex-col items-center py-8 px-4">
      <BackHome />
      <GameBuddy tip="Pop the bubbles before they float away! 🫧" />
      <h1 className="text-3xl font-extrabold text-cyan-800 mb-1">🫧 Bubble Pop</h1>
      <p className="text-gray-600 mb-4">Score: {score} · Time left: {timeLeft}s</p>

      <div className="relative w-full max-w-md h-96 bg-white/50 rounded-2xl shadow-inner overflow-hidden mb-6">
        {bubbles.map((b) => (
          <button
            key={b.id}
            onClick={() => handlePop(b.id)}
            style={{
              left: `${b.x}%`,
              top: `${b.y}%`,
              width: b.size,
              height: b.size,
            }}
            className="absolute rounded-full bg-cyan-300/80 border-2 border-cyan-400 hover:scale-110 transition-transform"
          />
        ))}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center text-gray-400">
            {isGameOver ? '' : 'Press start to spawn bubbles!'}
          </div>
        )}
      </div>

      {!isPlaying && (
        <button
          onClick={handleStart}
          className="bg-cyan-600 hover:bg-cyan-700 text-white font-semibold px-5 py-2 rounded-full mb-6"
        >
          {isGameOver ? '🔄 Play Again' : '▶ Start Game'}
        </button>
      )}

      {isGameOver && (
        <div className="text-center mb-4">
          <p className="text-2xl font-bold text-green-600 mb-3">⏰ Time's up!</p>
          <Scoreboard game="bubble-pop" score={score} scoreLabel="Bubbles popped" />
        </div>
      )}
    </div>
  )
}
