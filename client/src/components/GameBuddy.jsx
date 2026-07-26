import { useEffect, useState } from 'react'

// A friendly bear that walks in from the edge of the screen and gives a
// one-line tip about how to play the current game. Auto-hides after a
// few seconds, or the player can dismiss it early.
export default function GameBuddy({ tip }) {
  const [entered, setEntered] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const enterTimer = setTimeout(() => setEntered(true), 100)
    const autoHideTimer = setTimeout(() => setDismissed(true), 6000)
    return () => {
      clearTimeout(enterTimer)
      clearTimeout(autoHideTimer)
    }
  }, [])

  if (dismissed) return null

  return (
    <div
      className={`fixed bottom-3 z-50 flex items-end gap-2 transition-all duration-700 ease-out ${
        entered ? 'right-3' : '-right-48'
      }`}
    >
      <div className="relative bg-white rounded-2xl border-4 border-amber-200 shadow-lg px-4 py-2 max-w-[220px] font-display font-bold text-amber-900 text-sm sm:text-base">
        {tip}
        <button
          onClick={() => setDismissed(true)}
          aria-label="Dismiss tip"
          className="absolute -top-2 -right-2 bg-amber-400 hover:bg-amber-500 text-white rounded-full w-6 h-6 text-xs font-bold shadow"
        >
          ✕
        </button>
      </div>
      <span className="text-5xl sm:text-6xl animate-wiggle drop-shadow-md">🐻</span>
    </div>
  )
}
