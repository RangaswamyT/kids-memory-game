import { useEffect, useState } from 'react'
import BackHome from '../components/BackHome'
import GameBuddy from '../components/GameBuddy'
import Scoreboard from '../components/Scoreboard'

// The 6 pictures we use. Each one appears twice, making 12 cards total.
const EMOJIS = ['🐶', '🐱', '🐵', '🦁', '🐸', '🐷']

// Build a fresh shuffled deck of 12 cards.
// Each card is an object: { id, emoji, isFlipped, isMatched }
function createDeck() {
  const deck = [...EMOJIS, ...EMOJIS].map((emoji, index) => ({
    id: index,
    emoji,
    isFlipped: false,
    isMatched: false,
  }))
  // Fisher-Yates shuffle
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[deck[i], deck[j]] = [deck[j], deck[i]]
  }
  return deck
}

export default function MemoryMatch() {
  const [cards, setCards] = useState(createDeck)
  const [flippedIds, setFlippedIds] = useState([]) // ids of the 1-2 cards currently face-up
  const [moves, setMoves] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  const isWon = cards.every((card) => card.isMatched)

  // Start the timer on the very first click, stop it once the game is won.
  useEffect(() => {
    if (!isRunning || isWon) return
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(timer)
  }, [isRunning, isWon])

  function handleCardClick(clickedCard) {
    // Ignore clicks while two cards are already showing, or on cards
    // that are already matched/flipped.
    if (flippedIds.length === 2) return
    if (clickedCard.isMatched || clickedCard.isFlipped) return

    if (!isRunning) setIsRunning(true)

    const nextFlippedIds = [...flippedIds, clickedCard.id]
    setCards((prev) =>
      prev.map((c) => (c.id === clickedCard.id ? { ...c, isFlipped: true } : c))
    )
    setFlippedIds(nextFlippedIds)

    if (nextFlippedIds.length === 2) {
      setMoves((m) => m + 1)
      const [firstId, secondId] = nextFlippedIds
      const first = cards.find((c) => c.id === firstId)
      const second = clickedCard

      if (first.emoji === second.emoji) {
        // It's a match! Mark both as matched and clear the flipped pair.
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === firstId || c.id === secondId ? { ...c, isMatched: true } : c
            )
          )
          setFlippedIds([])
        }, 500)
      } else {
        // No match: flip both back over after a short pause.
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === firstId || c.id === secondId ? { ...c, isFlipped: false } : c
            )
          )
          setFlippedIds([])
        }, 800)
      }
    }
  }

  function handleRestart() {
    setCards(createDeck())
    setFlippedIds([])
    setMoves(0)
    setSeconds(0)
    setIsRunning(false)
  }

  // Fewer moves and less time = higher score. Never goes below 0.
  const score = Math.max(0, 1000 - moves * 10 - seconds * 2)

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 to-purple-100 flex flex-col items-center py-8 px-4">
      <BackHome />
      <GameBuddy tip="Flip two cards - find the matching pair! 🧠" />
      <h1 className="text-3xl font-extrabold text-purple-800 mb-1">🧠 Memory Card Match</h1>
      <p className="text-gray-600 mb-4">Moves: {moves} · Time: {seconds}s</p>

      <div className="grid grid-cols-4 gap-3 mb-6">
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => handleCardClick(card)}
            className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl text-3xl flex items-center justify-center shadow transition-transform
              ${card.isFlipped || card.isMatched ? 'bg-white rotate-0' : 'bg-purple-500 hover:bg-purple-600'}
              ${card.isMatched ? 'opacity-60' : ''}`}
          >
            {(card.isFlipped || card.isMatched) ? card.emoji : '❓'}
          </button>
        ))}
      </div>

      <button
        onClick={handleRestart}
        className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-5 py-2 rounded-full mb-6"
      >
        🔄 Restart
      </button>

      {isWon && (
        <div className="text-center mb-4">
          <p className="text-2xl font-bold text-green-600 mb-3">🎉 You won!</p>
          <Scoreboard game="memory-match" score={score} scoreLabel="Score" />
        </div>
      )}
    </div>
  )
}
