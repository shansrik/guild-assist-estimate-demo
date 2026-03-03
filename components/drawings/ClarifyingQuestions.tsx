'use client'

import { useState, useEffect } from 'react'

interface ClarifyingQuestionsProps {
  onAllAnswered: () => void
}

const questions = [
  {
    id: 0,
    thumbnailLabel: 'Detail 2: Typical Return/Exhaust Duct',
    question: 'Is the spin-in collar with volume damper required at all return duct connections?'
  },
  {
    id: 1,
    thumbnailLabel: 'Detail 4: Concrete Landing Section',
    question: 'Confirm the rebar spec: 2 layers of #3 cont. w/#3 @ 12" OC for landing sections?'
  },
  {
    id: 2,
    thumbnailLabel: 'Detail 1: Breakroom Plumbing',
    question: 'Should the breakroom (112) plumbing tie into the adjacent restroom wet wall?'
  }
]

export default function ClarifyingQuestions({ onAllAnswered }: ClarifyingQuestionsProps) {
  const [answers, setAnswers] = useState<(boolean | null)[]>([null, null, null])

  const handleAnswer = (index: number, value: boolean) => {
    setAnswers((prev) => {
      const next = [...prev]
      next[index] = value
      return next
    })
  }

  useEffect(() => {
    if (answers.every((a) => a !== null)) {
      onAllAnswered()
    }
  }, [answers, onAllAnswered])

  return (
    <div className="mb-4">
      {questions.map((q) => (
        <div
          key={q.id}
          className="bg-white shadow-sm rounded-xl p-3 mb-3"
        >
          {/* Thumbnail placeholder */}
          <div className="bg-gray-200 rounded h-16 w-full mb-2 flex items-center justify-center">
            <span className="text-xs text-gray-500 text-center px-2">{q.thumbnailLabel}</span>
          </div>

          {/* Question */}
          <p className="text-sm font-medium text-gray-800 mb-2">{q.question}</p>

          {/* Buttons or confirmed */}
          {answers[q.id] === null ? (
            <div className="flex gap-2">
              <button
                onClick={() => handleAnswer(q.id, true)}
                className="flex-1 py-1.5 text-xs font-semibold rounded-lg border transition-colors hover:bg-green-50 hover:border-green-400 hover:text-green-700 border-gray-200 text-gray-600"
              >
                Yes
              </button>
              <button
                onClick={() => handleAnswer(q.id, false)}
                className="flex-1 py-1.5 text-xs font-semibold rounded-lg border transition-colors hover:bg-red-50 hover:border-red-400 hover:text-red-600 border-gray-200 text-gray-600"
              >
                No
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                ✓ Confirmed
              </span>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
