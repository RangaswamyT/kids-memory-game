import { useState } from 'react'
import BackHome from '../components/BackHome'
import Scoreboard from '../components/Scoreboard'

const TOTAL_QUESTIONS = 10
const OPERATORS = ['+', '-', '*']

// Build one random question, e.g. { a: 4, b: 3, op: '+', answer: 7, choices: [7, 5, 9, 2] }
function generateQuestion() {
  const op = OPERATORS[Math.floor(Math.random() * OPERATORS.length)]
  let a = Math.floor(Math.random() * 10) + 1
  let b = Math.floor(Math.random() * 10) + 1
  if (op === '-' && b > a) [a, b] = [b, a] // keep subtraction non-negative for kids

  const answer = op === '+' ? a + b : op === '-' ? a - b : a * b

  const choices = new Set([answer])
  while (choices.size < 4) {
    const wrong = answer + Math.floor(Math.random() * 10) - 5
    if (wrong >= 0) choices.add(wrong)
  }

  return { a, b, op, answer, choices: shuffle([...choices]) }
}

function shuffle(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export default function MathQuiz() {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [question, setQuestion] = useState(generateQuestion)
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState(null) // null | 'correct' | 'wrong'
  const [finished, setFinished] = useState(false)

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
        setQuestion(generateQuestion())
        setFeedback(null)
      }
    }, 900)
  }

  function handleRestart() {
    setQuestionIndex(0)
    setQuestion(generateQuestion())
    setScore(0)
    setFeedback(null)
    setFinished(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-100 to-emerald-100 flex flex-col items-center py-8 px-4">
      <BackHome />
      <h1 className="text-3xl font-extrabold text-emerald-800 mb-1">➕ Math Quiz</h1>
      <p className="text-gray-600 mb-4">
        Question {Math.min(questionIndex + 1, TOTAL_QUESTIONS)} of {TOTAL_QUESTIONS} · Score: {score}
      </p>

      {!finished && (
        <>
          <div className="text-4xl font-bold text-gray-800 mb-6">
            {question.a} {question.op} {question.b} = ?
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
          <p className="text-2xl font-bold text-green-600 mb-3">
            🎉 You got {score} / {TOTAL_QUESTIONS} correct!
          </p>
          <button
            onClick={handleRestart}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-5 py-2 rounded-full mb-6"
          >
            🔄 Play Again
          </button>
          <Scoreboard game="math-quiz" score={score * 10} scoreLabel="Score" />
        </div>
      )}
    </div>
  )
}
