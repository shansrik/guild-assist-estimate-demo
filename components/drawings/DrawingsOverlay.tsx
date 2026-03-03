'use client'

import { useState } from 'react'
import { X } from 'lucide-react'
import UploadPhase from './UploadPhase'
import ProcessingPhase from './ProcessingPhase'
import ResultsPhase from './ResultsPhase'

interface DrawingsOverlayProps {
  onClose: () => void
}

type Phase = 'upload' | 'processing' | 'results'

export default function DrawingsOverlay({ onClose }: DrawingsOverlayProps) {
  const [phase, setPhase] = useState<Phase>('upload')

  const handleNext = () => {
    setPhase((prev) => {
      if (prev === 'upload') return 'processing'
      if (prev === 'processing') return 'results'
      return prev
    })
  }

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b bg-white">
        <button
          onClick={onClose}
          className="p-1 rounded-md hover:bg-gray-100 transition-colors"
          aria-label="Close overlay"
        >
          <X size={20} className="text-gray-600" />
        </button>
        <span className="font-semibold text-gray-900 text-sm">Draft an estimate</span>
        <div className="w-7" /> {/* Spacer to center title */}
      </div>

      {/* Phase indicator */}
      <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 border-b">
        {(['upload', 'processing', 'results'] as Phase[]).map((p, i) => (
          <div key={p} className="flex items-center gap-2">
            <div
              className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                phase === p
                  ? 'text-white'
                  : i < (['upload', 'processing', 'results'] as Phase[]).indexOf(phase)
                  ? 'bg-green-100 text-green-600'
                  : 'bg-gray-200 text-gray-400'
              }`}
              style={phase === p ? { backgroundColor: '#E8612D' } : {}}
            >
              {i + 1}
            </div>
            <span
              className={`text-xs capitalize ${
                phase === p ? 'font-semibold' : 'text-gray-400'
              }`}
              style={phase === p ? { color: '#E8612D' } : {}}
            >
              {p}
            </span>
            {i < 2 && <span className="text-gray-300 text-xs mx-1">›</span>}
          </div>
        ))}
      </div>

      {/* Body */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {phase === 'upload' && <UploadPhase onNext={handleNext} />}
        {phase === 'processing' && <ProcessingPhase onNext={handleNext} />}
        {phase === 'results' && <ResultsPhase />}
      </div>
    </div>
  )
}
