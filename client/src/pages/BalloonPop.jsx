import { useState } from 'react'
import BackHome from '../components/BackHome'
import Scoreboard from '../components/Scoreboard'

const TOTAL_ROUNDS = 8
const BALLOON_COLORS = ['bg-red-400', 'bg-blue-400', 'bg-yellow-400', 'bg-green-400', 'bg-purple-400', 'bg-pink-400']

function shuffle(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

// Pick a target number 1-10, plus 5 other unique numbers to float alongside it.
function generateRound() {
  const target = Math.floor(Math.random() * 10) + 1
  const pool = new Set([target])
  while (pool.size < 6) {
    pool.add(Math.floor(Math.random() * 10) + 1)
  }
  const balloons = shuffle([...pool]).map((num) => ({
    num,
    color: BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)],
  }))
  return { target, balloons }
}

export default function BalloonPop() {
  const [round, setRound] = useState(0)
  const [{ target, balloons }, setRoundData] = useState(generateRound)
  const [score, setScore] = useState(0)
  const [missedThisRound, setMissedThisRound] = useState(false)
  const [shakeNum, setShakeNum] = useState(null)
  const [poppedNum, setPoppedNum] = useState(null)
  const [finished, setFinished] = useState(false)

  function handleBalloonClick(num) {
    if (poppedNum != null || finished) return

    if (num === target) {
      setPoppedNum(num)
      if (!missedThisRound) setScore((s) => s + 1)

      setTimeout(() => {
        const nextRound = round + 1
        if (nextRound >= TOTAL_ROUNDS) {
          setFinished(true)
        } else {
          setRound(nextRound)
          setRoundData(generateRound())
          setMissedThisRound(false)
          setPoppedNum(null)
        }
      }, 700)
    } else {
      // Wrong balloon: shake it, but let them try again - no penalty for little learners.
      setMissedThisRound(true)
      setShakeNum(num)
      setTimeout(() => setShakeNum(null), 400)
    }
  }

  function handleRestart() {
    setRound(0)
    setRoundData(generateRound())
    setScore(0)
    setMissedThisRound(false)
    setShakeNum(null)
    setPoppedNum(null)
    setFinished(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-200 to-blue-100 flex flex-col items-center py-8 px-4">
      <BackHome />
      <h1 className="font-display text-4xl font-extrabold text-blue-800 mb-1">🎈 Balloon Pop</h1>
      <p className="font-display text-lg text-gray-700 mb-4">
        Round {Math.min(round + 1, TOTAL_ROUNDS)} of {TOTAL_ROUNDS} · Popped: {score}
      </p>

      {!finished && (
        <>
          <p key={round} className="font-display animate-pop text-2xl font-bold text-blue-900 mb-4">
            🎯 Find balloon number {target}!
          </p>

          <div className="grid grid-cols-3 gap-5 mb-6">
            {balloons.map((b) => (
              <button
                key={b.num}
                onClick={() => handleBalloonClick(b.num)}
                className={`w-20 h-24 sm:w-24 sm:h-28 rounded-full ${b.color} border-4 border-white shadow-lg flex items-center justify-center text-2xl font-display font-extrabold text-white transition-transform
                  ${poppedNum === b.num ? 'scale-0' : 'hover:scale-110 active:scale-95'}
                  ${shakeNum === b.num ? 'animate-shake' : ''}`}
              >
                {b.num}
              </button>
            ))}
          </div>
        </>
      )}

      {finished && (
        <div className="text-center mb-4">
          <p className="font-display text-2xl font-bold text-green-600 mb-3">
            🎉 You popped {score} / {TOTAL_ROUNDS} first try!
          </p>
          <button
            onClick={handleRestart}
            className="font-display bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold text-lg px-6 py-3 rounded-full mb-6 transition-transform"
          >
            🔄 Play Again
          </button>
          <Scoreboard game="balloon-pop" score={score} scoreLabel="Popped" />
        </div>
      )}
    </div>
  )
}
