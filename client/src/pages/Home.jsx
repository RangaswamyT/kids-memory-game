import { Link } from 'react-router-dom'

// List of all games in the hub. Adding a new game later just means
// adding one more object here plus a route in App.jsx.
const GAMES = [
  { path: '/memory-match', emoji: '🧠', name: 'Memory Card Match', color: 'bg-pink-100' },
  { path: '/whack-a-mole', emoji: '🔨', name: 'Whack-a-Mole', color: 'bg-yellow-100' },
  { path: '/simon-says', emoji: '🎨', name: 'Simon Says', color: 'bg-blue-100' },
  { path: '/math-quiz', emoji: '➕', name: 'Math Quiz', color: 'bg-green-100' },
  { path: '/bubble-pop', emoji: '🫧', name: 'Bubble Pop', color: 'bg-cyan-100' },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-200 to-pink-100 flex flex-col items-center py-10 px-4">
      <h1 className="text-4xl font-extrabold text-purple-800 mb-2">🎮 Kids Game Hub</h1>
      <p className="text-purple-600 mb-8">Pick a game to play!</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl w-full">
        {GAMES.map((g) => (
          <Link
            key={g.path}
            to={g.path}
            className={`${g.color} rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all p-6 flex flex-col items-center gap-2`}
          >
            <span className="text-5xl">{g.emoji}</span>
            <span className="text-lg font-bold text-gray-800">{g.name}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
