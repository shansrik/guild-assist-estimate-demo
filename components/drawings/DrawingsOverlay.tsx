'use client'
import { useState } from 'react'
import { X } from 'lucide-react'
import UploadPhase from './UploadPhase'
import ProcessingPhase from './ProcessingPhase'
import ResultsPhase from './ResultsPhase'

type Phase = 'upload' | 'processing' | 'results'

interface Props { onClose: () => void }

export default function DrawingsOverlay({ onClose }: Props) {
  const [phase, setPhase] = useState<Phase>('upload')

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b">
        <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
          <X size={22} />
        </button>
        <span className="font-semibold text-gray-900">Draft an estimate</span>
        <div className="w-8" />
      </div>
      <div className="flex-1 overflow-hidden flex flex-col">
        {phase === 'upload' && <UploadPhase onNext={() => setPhase('processing')} />}
        {phase === 'processing' && <ProcessingPhase onNext={() => setPhase('results')} />}
        {phase === 'results' && <ResultsPhase />}
      </div>
    </div>
  )
}
