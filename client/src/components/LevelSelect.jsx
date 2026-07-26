const LEVELS = [
  { level: 1, label: 'Easy', emoji: '🌱', color: 'bg-green-500 hover:bg-green-600' },
  { level: 2, label: 'Medium', emoji: '⭐', color: 'bg-yellow-500 hover:bg-yellow-600' },
  { level: 3, label: 'Hard', emoji: '🔥', color: 'bg-red-500 hover:bg-red-600' },
]

// Shared "pick a difficulty" screen used by every game that has levels.
// Props:
//   onSelect - called with the chosen level number (1, 2, or 3)
//   accent   - text color class for the heading, to match the game's theme
export default function LevelSelect({ onSelect, accent = 'text-purple-800' }) {
  return (
    <div className="flex flex-col items-center">
      <p className={`font-display text-xl font-bold mb-4 ${accent}`}>Choose a level!</p>
      <div className="flex flex-wrap justify-center gap-4 mb-6">
        {LEVELS.map((lvl) => (
          <button
            key={lvl.level}
            onClick={() => onSelect(lvl.level)}
            className={`font-display text-white font-bold text-lg px-6 py-4 rounded-2xl border-4 border-white shadow-lg hover:scale-105 active:scale-95 transition-transform ${lvl.color}`}
          >
            <div className="text-3xl mb-1">{lvl.emoji}</div>
            Level {lvl.level}
            <div className="text-sm font-semibold opacity-90">{lvl.label}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
