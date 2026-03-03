'use client'

import { useEffect, useState } from 'react'
import { Loader2, CheckCircle2 } from 'lucide-react'

interface ProcessingPhaseProps {
  onNext: () => void
}

const steps = [
  "Analyzing drawings...",
  "Identifying scope of work...",
  "Generating 3D visualizations...",
  "Estimating costs..."
]

export default function ProcessingPhase({ onNext }: ProcessingPhaseProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (done) return

    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= steps.length - 1) {
          clearInterval(interval)
          setDone(true)
          return prev
        }
        return prev + 1
      })
    }, 1500)

    return () => clearInterval(interval)
  }, [done])

  useEffect(() => {
    if (done) {
      const timer = setTimeout(() => {
        onNext()
      }, 800)
      return () => clearTimeout(timer)
    }
  }, [done, onNext])

  return (
    <div className="flex-1 px-4 py-6 flex flex-col gap-4">
      {/* Thumbnail bubble - left aligned */}
      <div className="flex items-start gap-2">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 px-3 py-2 max-w-[60%]">
          <p className="text-xs text-gray-500 mb-2 font-medium">3 drawings uploaded</p>
          <div className="flex gap-1">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-10 h-8 bg-gray-200 rounded flex-shrink-0" />
            ))}
          </div>
        </div>
      </div>

      {/* Processing panel - right side / main */}
      <div className="bg-white rounded-2xl shadow-md p-4 flex flex-col gap-3">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center" style={{ backgroundColor: '#E8612D' }}>
            <span className="text-white text-xs font-bold">G</span>
          </div>
          <span className="text-sm font-semibold text-gray-800">Guild Assist</span>
        </div>

        {steps.map((step, index) => {
          const isCompleted = index < currentStep || (index === currentStep && done)
          const isActive = index === currentStep && !done
          const isPending = index > currentStep

          return (
            <div key={step} className="flex items-center gap-3">
              {isActive && (
                <Loader2 size={16} className="animate-spin flex-shrink-0" style={{ color: '#E8612D' }} />
              )}
              {isCompleted && (
                <CheckCircle2 size={16} className="text-green-500 flex-shrink-0" />
              )}
              {isPending && (
                <div className="w-4 h-4 rounded-full border-2 border-gray-200 flex-shrink-0" />
              )}
              <span
                className={`text-sm transition-all ${
                  isActive
                    ? 'font-medium'
                    : isCompleted
                    ? 'text-green-600 line-through'
                    : 'text-gray-400'
                }`}
                style={isActive ? { color: '#E8612D' } : {}}
              >
                {step}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
