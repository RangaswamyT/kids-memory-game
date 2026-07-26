import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import MemoryMatch from './pages/MemoryMatch'
import WhackAMole from './pages/WhackAMole'
import SimonSays from './pages/SimonSays'
import MathQuiz from './pages/MathQuiz'
import BubblePop from './pages/BubblePop'
import BalloonPop from './pages/BalloonPop'
import AnimalSounds from './pages/AnimalSounds'
import ShapeSorter from './pages/ShapeSorter'
import CountingStars from './pages/CountingStars'
import LetterHunt from './pages/LetterHunt'
import OddOneOut from './pages/OddOneOut'
import TrafficLight from './pages/TrafficLight'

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
      <Route path="/balloon-pop" element={<BalloonPop />} />
      <Route path="/animal-sounds" element={<AnimalSounds />} />
      <Route path="/shape-sorter" element={<ShapeSorter />} />
      <Route path="/counting-stars" element={<CountingStars />} />
      <Route path="/letter-hunt" element={<LetterHunt />} />
      <Route path="/odd-one-out" element={<OddOneOut />} />
      <Route path="/traffic-light" element={<TrafficLight />} />
    </Routes>
  )
}

export default App
