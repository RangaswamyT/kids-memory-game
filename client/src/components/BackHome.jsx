import { Link } from 'react-router-dom'

// Small "⬅ Back to menu" link shown at the top of every game page.
export default function BackHome() {
  return (
    <Link
      to="/"
      className="inline-block mb-4 text-purple-700 font-semibold hover:underline"
    >
      ⬅ Back to menu
    </Link>
  )
}
