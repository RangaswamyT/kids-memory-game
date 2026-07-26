import { useState } from 'react'
import BackHome from '../components/BackHome'
import GameBuddy from '../components/GameBuddy'
import LevelSelect from '../components/LevelSelect'
import Scoreboard from '../components/Scoreboard'

const ROUNDS_PER_LEVEL = 6
const BALLOON_COLORS = ['bg-red-400', 'bg-blue-400', 'bg-yellow-400', 'bg-green-400', 'bg-purple-400', 'bg-pink-400']
const LEVEL_CONFIG = {
  1: { max: 5, options: 4 },
  2: { max: 10, options: 6 },
  3: { max: 20, options: 8 },
}

function shuffle(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

// Pick a target number and enough other unique numbers to float alongside it.
function generateRound(level) {
  const { max, options } = LEVEL_CONFIG[level]
  const target = Math.floor(Math.random() * max) + 1
  const pool = new Set([target])
  while (pool.size < options) {
    pool.add(Math.floor(Math.random() * max) + 1)
  }
  const balloons = shuffle([...pool]).map((num) => ({
    num,
    color: BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)],
  }))
  return { target, balloons }
}

export default function BalloonPop() {
  const [level, setLevel] = useState(null)
  const [round, setRound] = useState(0)
  const [roundData, setRoundData] = useState(null)
  const [score, setScore] = useState(0)
  const [missedThisRound, setMissedThisRound] = useState(false)
  const [shakeNum, setShakeNum] = useState(null)
  const [poppedNum, setPoppedNum] = useState(null)
  const [finished, setFinished] = useState(false)

  function handleSelectLevel(chosenLevel) {
    setLevel(chosenLevel)
    setRound(0)
    setRoundData(generateRound(chosenLevel))
    setScore(0)
    setMissedThisRound(false)
    setShakeNum(null)
    setPoppedNum(null)
    setFinished(false)
  }

  function handleBalloonClick(num) {
    if (poppedNum != null || finished) return

    if (num === roundData.target) {
      setPoppedNum(num)
      if (!missedThisRound) setScore((s) => s + 1)

      setTimeout(() => {
        const nextRound = round + 1
        if (nextRound >= ROUNDS_PER_LEVEL) {
          setFinished(true)
        } else {
          setRound(nextRound)
          setRoundData(generateRound(level))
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

  function handleChangeLevel() {
    setLevel(null)
    setFinished(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-200 to-blue-100 flex flex-col items-center py-8 px-4">
      <BackHome />
      <GameBuddy tip="Pop the balloon with the number I call out! 🎈" />
      <h1 className="font-display text-4xl font-extrabold text-blue-800 mb-1">🎈 Balloon Pop</h1>

      {level == null && <LevelSelect onSelect={handleSelectLevel} accent="text-blue-800" />}

      {level != null && !finished && roundData && (
        <>
          <p className="font-display text-lg text-gray-700 mb-4">
            Level {level} · Round {Math.min(round + 1, ROUNDS_PER_LEVEL)} of {ROUNDS_PER_LEVEL} · Popped: {score}
          </p>
          <p key={round} className="font-display animate-pop text-2xl font-bold text-blue-900 mb-4">
            🎯 Find balloon number {roundData.target}!
          </p>

          <div className="grid grid-cols-3 gap-5 mb-6">
            {roundData.balloons.map((b) => (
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
            🎉 You popped {score} / {ROUNDS_PER_LEVEL} first try!
          </p>
          <div className="flex gap-3 justify-center mb-6">
            <button
              onClick={() => handleSelectLevel(level)}
              className="font-display bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold text-lg px-6 py-3 rounded-full transition-transform"
            >
              🔄 Play Again
            </button>
            <button
              onClick={handleChangeLevel}
              className="font-display bg-white hover:bg-blue-50 active:scale-95 text-blue-700 font-bold text-lg px-6 py-3 rounded-full border-4 border-blue-200 transition-transform"
            >
              🎚️ Change Level
            </button>
          </div>
          <Scoreboard game={`balloon-pop-l${level}`} score={score} scoreLabel="Popped" />
        </div>
      )}
    </div>
  )
}
