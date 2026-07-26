import { useEffect, useState } from 'react'
import BackHome from '../components/BackHome'
import GameBuddy from '../components/GameBuddy'
import Scoreboard from '../components/Scoreboard'

const TOTAL_LIGHTS = 10
const COLORS = ['red', 'yellow', 'green']
const MIN_MS = 900
const MAX_MS = 1800
const LIGHT_STYLES = { red: 'bg-red-500', yellow: 'bg-yellow-400', green: 'bg-green-500' }

function randomColor() {
  return COLORS[Math.floor(Math.random() * COLORS.length)]
}

function randomDuration() {
  return Math.floor(Math.random() * (MAX_MS - MIN_MS)) + MIN_MS
}

export default function TrafficLight() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [lightIndex, setLightIndex] = useState(0)
  const [color, setColor] = useState('red')
  const [score, setScore] = useState(0)
  const [message, setMessage] = useState(null)
  const [tappedThisLight, setTappedThisLight] = useState(false)
  const [finished, setFinished] = useState(false)

  // Show a new random light color for a random amount of time while playing,
  // so the player can't just memorize a rhythm.
  useEffect(() => {
    if (!isPlaying) return
    if (lightIndex >= TOTAL_LIGHTS) {
      setIsPlaying(false)
      setFinished(true)
      return
    }
    setColor(randomColor())
    setTappedThisLight(false)
    const advance = setTimeout(() => setLightIndex((i) => i + 1), randomDuration())
    return () => clearTimeout(advance)
  }, [isPlaying, lightIndex])

  function handleStart() {
    setScore(0)
    setLightIndex(0)
    setMessage(null)
    setFinished(false)
    setIsPlaying(true)
  }

  function handleTap() {
    if (!isPlaying || tappedThisLight) return
    setTappedThisLight(true)

    if (color === 'green') {
      setScore((s) => s + 1)
      setMessage('🎉 Nice tap!')
    } else if (color === 'red') {
      setScore((s) => Math.max(0, s - 1))
      setMessage('🛑 Oops, that was red!')
    } else {
      setMessage('⏳ Wait for green!')
    }
    setTimeout(() => setMessage(null), 500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-200 to-gray-100 flex flex-col items-center py-8 px-4">
      <BackHome />
      <GameBuddy tip="Only tap the button when the light turns GREEN! 🚦" />
      <h1 className="font-display text-4xl font-extrabold text-gray-800 mb-1">🚦 Traffic Light</h1>
      <p className="font-display text-lg text-gray-700 mb-4">
        {isPlaying ? `Light ${Math.min(lightIndex + 1, TOTAL_LIGHTS)} of ${TOTAL_LIGHTS} · ` : ''}Score: {score}
      </p>

      {isPlaying && (
        <>
          <div className="bg-gray-800 rounded-3xl p-4 flex flex-col gap-3 mb-6 shadow-xl">
            {COLORS.map((c) => (
              <div
                key={c}
                className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-gray-700 transition-colors ${
                  color === c ? LIGHT_STYLES[c] : 'bg-gray-600'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleTap}
            className="font-display bg-white hover:bg-gray-50 active:scale-95 text-gray-800 font-extrabold text-2xl w-32 h-32 rounded-full border-4 border-gray-300 shadow-lg transition-transform mb-4"
          >
            TAP!
          </button>

          {message && <p className="font-display text-lg font-bold text-gray-800 mb-4">{message}</p>}
        </>
      )}

      {!isPlaying && (
        <button
          onClick={handleStart}
          className="font-display bg-gray-800 hover:bg-gray-900 active:scale-95 text-white font-bold text-lg px-6 py-3 rounded-full mb-6 transition-transform"
        >
          {finished ? '🔄 Play Again' : '▶ Start Game'}
        </button>
      )}

      {finished && (
        <div className="text-center mb-4">
          <p className="font-display text-2xl font-bold text-green-600 mb-3">🏁 Game over! Final score: {score}</p>
          <Scoreboard game="traffic-light" score={score} scoreLabel="Score" />
        </div>
      )}
    </div>
  )
}
