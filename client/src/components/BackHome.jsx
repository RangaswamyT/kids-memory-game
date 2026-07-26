import { Link } from 'react-router-dom'

// Big, friendly "back to menu" button shown at the top of every game page.
export default function BackHome() {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-1 mb-4 bg-white/90 hover:bg-white text-purple-700 font-display font-bold text-lg px-5 py-2 rounded-full shadow-md hover:scale-105 active:scale-95 transition-transform"
    >
      ⬅ Back to menu
    </Link>
  )
}
