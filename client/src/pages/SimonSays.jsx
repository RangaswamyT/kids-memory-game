import { useEffect, useRef, useState } from 'react'
import BackHome from '../components/BackHome'
import GameBuddy from '../components/GameBuddy'
import Scoreboard from '../components/Scoreboard'

const COLORS = [
  { key: 'red', className: 'bg-red-500', lit: 'bg-red-300' },
  { key: 'blue', className: 'bg-blue-500', lit: 'bg-blue-300' },
  { key: 'green', className: 'bg-green-500', lit: 'bg-green-300' },
  { key: 'yellow', className: 'bg-yellow-500', lit: 'bg-yellow-300' },
]

function randomColorKey() {
  return COLORS[Math.floor(Math.random() * COLORS.length)].key
}

export default function SimonSays() {
  const [sequence, setSequence] = useState([]) // the full pattern to repeat
  const [playerIndex, setPlayerIndex] = useState(0) // how far the player has repeated correctly
  const [activeColor, setActiveColor] = useState(null) // which button is lit right now
  const [isPlayingBack, setIsPlayingBack] = useState(false) // true while computer shows the pattern
  const [isPlaying, setIsPlaying] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const timeouts = useRef([])

  // Clear any pending timeouts when leaving the page, to avoid lighting
  // up buttons after the component is gone.
  useEffect(() => {
    return () => timeouts.current.forEach(clearTimeout)
  }, [])

  function playSequence(seq) {
    setIsPlayingBack(true)
    setPlayerIndex(0)
    seq.forEach((color, i) => {
      timeouts.current.push(
        setTimeout(() => setActiveColor(color), i * 800)
      )
      timeouts.current.push(
        setTimeout(() => setActiveColor(null), i * 800 + 400)
      )
    })
    timeouts.current.push(
      setTimeout(() => setIsPlayingBack(false), seq.length * 800)
    )
  }

  function handleStart() {
    const firstColor = randomColorKey()
    setGameOver(false)
    setIsPlaying(true)
    setSequence([firstColor])
    playSequence([firstColor])
  }

  function handleColorClick(colorKey) {
    if (!isPlaying || isPlayingBack || gameOver) return

    // Flash the button the player just clicked for visual feedback.
    setActiveColor(colorKey)
    setTimeout(() => setActiveColor(null), 200)

    if (colorKey !== sequence[playerIndex]) {
      setIsPlaying(false)
      setGameOver(true)
      return
    }

    const nextIndex = playerIndex + 1
    if (nextIndex === sequence.length) {
      // Player repeated the whole pattern correctly - add one more step.
      const nextSequence = [...sequence, randomColorKey()]
      setSequence(nextSequence)
      setTimeout(() => playSequence(nextSequence), 700)
    } else {
      setPlayerIndex(nextIndex)
    }
  }

  // Rounds fully completed before the mistake (or before quitting).
  const score = gameOver ? sequence.length - 1 : 0

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-indigo-100 flex flex-col items-center py-8 px-4">
      <BackHome />
      <GameBuddy tip="Watch the pattern, then repeat it back! 🎨" />
      <h1 className="text-3xl font-extrabold text-indigo-800 mb-1">🎨 Simon Says</h1>
      <p className="text-gray-600 mb-4">
        Round: {Math.max(sequence.length - (gameOver ? 1 : 0), 0)}
        {isPlayingBack && ' · Watch the pattern...'}
        {isPlaying && !isPlayingBack && !gameOver && ' · Your turn!'}
      </p>

      <div className="grid grid-cols-2 gap-3 mb-6">
        {COLORS.map((c) => (
          <button
            key={c.key}
            onClick={() => handleColorClick(c.key)}
            className={`w-24 h-24 sm:w-28 sm:h-28 rounded-2xl shadow transition-colors
              ${activeColor === c.key ? c.lit : c.className}`}
          />
        ))}
      </div>

      {!isPlaying && (
        <button
          onClick={handleStart}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2 rounded-full mb-6"
        >
          {gameOver ? '🔄 Play Again' : '▶ Start Game'}
        </button>
      )}

      {gameOver && (
        <div className="text-center mb-4">
          <p className="text-2xl font-bold text-green-600 mb-3">Game over!</p>
          <Scoreboard game="simon-says" score={score} scoreLabel="Rounds" />
        </div>
      )}
    </div>
  )
}
