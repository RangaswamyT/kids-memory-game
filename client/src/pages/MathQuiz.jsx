import { useState } from 'react'
import BackHome from '../components/BackHome'
import GameBuddy from '../components/GameBuddy'
import LevelSelect from '../components/LevelSelect'
import Scoreboard from '../components/Scoreboard'

const TOTAL_QUESTIONS = 10
const LEVEL_CONFIG = {
  1: { ops: ['+', '-'], maxNum: 5 },
  2: { ops: ['+', '-', '*'], maxNum: 10 },
  3: { ops: ['+', '-', '*', '/'], maxNum: 12 },
}

function shuffle(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

// Build one random question for the level, e.g. { a: 4, b: 3, op: '+', answer: 7, choices: [7, 5, 9, 2] }
function generateQuestion(level) {
  const { ops, maxNum } = LEVEL_CONFIG[level]
  const op = ops[Math.floor(Math.random() * ops.length)]

  let a, b, answer
  if (op === '/') {
    // Build it backwards so the division always comes out even.
    b = Math.floor(Math.random() * Math.min(maxNum, 10)) + 1
    answer = Math.floor(Math.random() * 10) + 1
    a = answer * b
  } else {
    a = Math.floor(Math.random() * maxNum) + 1
    b = Math.floor(Math.random() * maxNum) + 1
    if (op === '-' && b > a) [a, b] = [b, a] // keep subtraction non-negative for kids
    answer = op === '+' ? a + b : op === '-' ? a - b : a * b
  }

  const choices = new Set([answer])
  while (choices.size < 4) {
    const wrong = answer + Math.floor(Math.random() * 10) - 5
    if (wrong >= 0) choices.add(wrong)
  }

  return { a, b, op, answer, choices: shuffle([...choices]) }
}

export default function MathQuiz() {
  const [level, setLevel] = useState(null)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [question, setQuestion] = useState(null)
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState(null) // null | 'correct' | 'wrong'
  const [finished, setFinished] = useState(false)

  function handleSelectLevel(chosenLevel) {
    setLevel(chosenLevel)
    setQuestionIndex(0)
    setQuestion(generateQuestion(chosenLevel))
    setScore(0)
    setFeedback(null)
    setFinished(false)
  }

  function handleAnswerClick(choice) {
    if (feedback) return // already answered this question, wait for next

    const isCorrect = choice === question.answer
    setFeedback(isCorrect ? 'correct' : 'wrong')
    if (isCorrect) setScore((s) => s + 1)

    setTimeout(() => {
      const nextIndex = questionIndex + 1
      if (nextIndex >= TOTAL_QUESTIONS) {
        setFinished(true)
      } else {
        setQuestionIndex(nextIndex)
        setQuestion(generateQuestion(level))
        setFeedback(null)
      }
    }, 900)
  }

  function handleChangeLevel() {
    setLevel(null)
    setFinished(false)
  }

  const opSymbol = { '+': '+', '-': '−', '*': '×', '/': '÷' }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-100 to-emerald-100 flex flex-col items-center py-8 px-4">
      <BackHome />
      <GameBuddy tip="Work out the answer, then tap it! ➕" />
      <h1 className="font-display text-4xl font-extrabold text-emerald-800 mb-1">➕ Math Quiz</h1>

      {level == null && <LevelSelect onSelect={handleSelectLevel} accent="text-emerald-800" />}

      {level != null && !finished && question && (
        <>
          <p className="font-display text-lg text-gray-700 mb-4">
            Level {level} · Question {Math.min(questionIndex + 1, TOTAL_QUESTIONS)} of {TOTAL_QUESTIONS} · Score: {score}
          </p>

          <div className="text-4xl font-bold text-gray-800 mb-6">
            {question.a} {opSymbol[question.op]} {question.b} = ?
          </div>

          <div className="grid grid-cols-2 gap-3 mb-6 w-full max-w-xs">
            {question.choices.map((choice) => {
              const isThisCorrect = feedback && choice === question.answer
              const isThisWrongPick = feedback === 'wrong' && choice !== question.answer
              return (
                <button
                  key={choice}
                  onClick={() => handleAnswerClick(choice)}
                  className={`text-xl font-semibold py-3 rounded-xl shadow transition-colors
                    ${isThisCorrect ? 'bg-green-400 text-white' : ''}
                    ${!feedback ? 'bg-white hover:bg-emerald-50' : ''}
                    ${!isThisCorrect && !isThisWrongPick && feedback ? 'bg-white opacity-60' : ''}
                    ${isThisWrongPick ? 'bg-red-200' : ''}`}
                >
                  {choice}
                </button>
              )
            })}
          </div>
        </>
      )}

      {finished && (
        <div className="text-center mb-4">
          <p className="font-display text-2xl font-bold text-green-600 mb-3">
            🎉 You got {score} / {TOTAL_QUESTIONS} correct!
          </p>
          <div className="flex gap-3 justify-center mb-6">
            <button
              onClick={() => handleSelectLevel(level)}
              className="font-display bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-lg px-6 py-3 rounded-full transition-transform"
            >
              🔄 Play Again
            </button>
            <button
              onClick={handleChangeLevel}
              className="font-display bg-white hover:bg-emerald-50 active:scale-95 text-emerald-700 font-bold text-lg px-6 py-3 rounded-full border-4 border-emerald-200 transition-transform"
            >
              🎚️ Change Level
            </button>
          </div>
          <Scoreboard game={`math-quiz-l${level}`} score={score * 10} scoreLabel="Score" />
        </div>
      )}
    </div>
  )
}
