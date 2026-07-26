import { Link } from 'react-router-dom'

// List of all games in the hub. Adding a new game later just means
// adding one more object here plus a route in App.jsx.
const GAMES = [
  { path: '/memory-match', emoji: '🧠', name: 'Memory Card Match', color: 'from-pink-300 to-pink-200' },
  { path: '/whack-a-mole', emoji: '🔨', name: 'Whack-a-Mole', color: 'from-yellow-300 to-yellow-200' },
  { path: '/simon-says', emoji: '🎨', name: 'Simon Says', color: 'from-blue-300 to-blue-200' },
  { path: '/math-quiz', emoji: '➕', name: 'Math Quiz', color: 'from-green-300 to-green-200' },
  { path: '/bubble-pop', emoji: '🫧', name: 'Bubble Pop', color: 'from-cyan-300 to-cyan-200' },
  { path: '/balloon-pop', emoji: '🎈', name: 'Balloon Pop', color: 'from-red-300 to-red-200' },
  { path: '/animal-sounds', emoji: '🐄', name: 'Animal Sounds', color: 'from-lime-300 to-lime-200' },
  { path: '/shape-sorter', emoji: '🔺', name: 'Shape Sorter', color: 'from-orange-300 to-orange-200' },
  { path: '/counting-stars', emoji: '⭐', name: 'Counting Stars', color: 'from-violet-300 to-violet-200' },
  { path: '/letter-hunt', emoji: '🔤', name: 'Letter Hunt', color: 'from-teal-300 to-teal-200' },
  { path: '/odd-one-out', emoji: '🧩', name: 'Odd One Out', color: 'from-rose-300 to-rose-200' },
  { path: '/traffic-light', emoji: '🚦', name: 'Traffic Light', color: 'from-gray-300 to-gray-200' },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-300 via-pink-200 to-yellow-100 flex flex-col items-center py-10 px-4">
      <h1 className="font-display text-5xl font-extrabold text-purple-800 mb-2 animate-bounce-in drop-shadow-sm">
        🎮 Kids Game Hub
      </h1>
      <p className="font-display text-xl font-semibold text-purple-700 mb-8">
        Pick a game and let's play! 🥳
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl w-full">
        {GAMES.map((g, i) => (
          <Link
            key={g.path}
            to={g.path}
            style={{ animationDelay: `${i * 60}ms` }}
            className={`animate-bounce-in bg-gradient-to-br ${g.color} rounded-3xl border-4 border-white shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:rotate-1 active:scale-95 transition-all p-6 flex flex-col items-center gap-3`}
          >
            <span className="text-6xl drop-shadow-md">{g.emoji}</span>
            <span className="font-display text-xl font-bold text-gray-800 text-center">{g.name}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
