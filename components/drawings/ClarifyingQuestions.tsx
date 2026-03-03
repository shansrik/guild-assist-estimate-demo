'use client'
import { useState, useEffect } from 'react'
import { Check } from 'lucide-react'

interface Props { onAllAnswered: () => void }

const questions = [
  {
    label: 'Detail 2: Typical Return/Exhaust Duct',
    text: 'Is the spin-in collar with volume damper required at all return duct connections?',
  },
  {
    label: 'Detail 4: Concrete Landing Section',
    text: 'Confirm the rebar spec: 2 layers of #3 cont. w/#3 @ 12" OC for landing sections?',
  },
  {
    label: 'Detail 1: Breakroom Plumbing',
    text: 'Should the breakroom (112) plumbing tie into the adjacent restroom wet wall?',
  },
]

export default function ClarifyingQuestions({ onAllAnswered }: Props) {
  const [answers, setAnswers] = useState<(boolean | null)[]>([null, null, null])

  const answer = (i: number, val: boolean) => {
    setAnswers(prev => { const next = [...prev]; next[i] = val; return next })
  }

  useEffect(() => {
    if (answers.every(a => a !== null)) onAllAnswered()
  }, [answers, onAllAnswered])

  return (
    <div className="space-y-3 mb-4">
      {questions.map((q, i) => (
        <div key={i} className="bg-white border border-gray-200 rounded-2xl p-3 shadow-sm">
          <div className="w-full h-14 bg-gray-100 rounded-lg mb-2" />
          <p className="text-[11px] text-gray-400 mb-1">{q.label}</p>
          <p className="text-sm font-medium text-gray-800 mb-3">{q.text}</p>
          {answers[i] === null ? (
            <div className="flex gap-2">
              <button
                onClick={() => answer(i, true)}
                className="flex-1 py-1.5 text-sm font-medium border border-gray-300 rounded-full hover:border-green-400 hover:text-green-600 transition-colors"
              >
                Yes
              </button>
              <button
                onClick={() => answer(i, false)}
                className="flex-1 py-1.5 text-sm font-medium border border-gray-300 rounded-full hover:border-red-400 hover:text-red-600 transition-colors"
              >
                No
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-green-600">
              <Check size={15} />
              <span className="text-sm font-medium">Confirmed</span>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
