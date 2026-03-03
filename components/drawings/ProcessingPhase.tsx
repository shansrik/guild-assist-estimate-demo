'use client'
import { useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'

interface Props { onNext: () => void }

const steps = [
  "Analyzing drawings...",
  "Identifying scope of work...",
  "Generating 3D visualizations...",
  "Estimating costs...",
]

export default function ProcessingPhase({ onNext }: Props) {
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    if (currentStep >= steps.length) {
      setTimeout(onNext, 500)
      return
    }
    const timer = setTimeout(() => setCurrentStep(s => s + 1), 1500)
    return () => clearTimeout(timer)
  }, [currentStep, onNext])

  return (
    <div className="flex-1 flex flex-col p-4 gap-4">
      {/* Thumbnail bubble */}
      <div className="flex items-center gap-2 bg-gray-100 rounded-xl px-3 py-2 self-start">
        <div className="flex gap-1">
          {[0,1,2].map(i => <div key={i} className="w-7 h-9 bg-gray-300 rounded" />)}
        </div>
        <span className="text-xs text-gray-500">3 drawings</span>
      </div>

      {/* Processing card - styled to match screenshot 2 */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
        <p className="text-xs font-bold tracking-widest mb-4" style={{ color: '#C4622B' }}>
          GUILD ASSIST
        </p>
        <div className="space-y-4">
          {steps.map((step, i) => {
            const done = i < currentStep
            const active = i === currentStep
            return (
              <div key={step} className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5">
                  {done ? (
                    <svg width="16" height="16" viewBox="0 0 16 16" className="text-gray-500">
                      <path d="M3 8l3.5 3.5L13 4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ) : active ? (
                    <Loader2 size={16} className="animate-spin" style={{ color: '#C4622B' }} />
                  ) : (
                    <div className="w-4 h-4 rounded-full border border-gray-300" />
                  )}
                </div>
                <span className={`text-sm leading-tight ${done ? 'text-gray-400' : active ? 'text-gray-900 font-medium' : 'text-gray-400'}`}>
                  {step}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
