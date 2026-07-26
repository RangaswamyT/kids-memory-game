import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import MemoryMatch from './pages/MemoryMatch'
import WhackAMole from './pages/WhackAMole'
import SimonSays from './pages/SimonSays'
import MathQuiz from './pages/MathQuiz'
import BubblePop from './pages/BubblePop'

// The whole app is just a list of "when the URL is X, show component Y".
// Home shows the game picker; every other path is one game's page.
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/memory-match" element={<MemoryMatch />} />
      <Route path="/whack-a-mole" element={<WhackAMole />} />
      <Route path="/simon-says" element={<SimonSays />} />
      <Route path="/math-quiz" element={<MathQuiz />} />
      <Route path="/bubble-pop" element={<BubblePop />} />
    </Routes>
  )
}

export default App
