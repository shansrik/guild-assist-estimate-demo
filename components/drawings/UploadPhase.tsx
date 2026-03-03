'use client'

import { useState, useRef } from 'react'
import { UploadCloud } from 'lucide-react'

interface UploadPhaseProps {
  onNext: () => void
}

const sampleDrawings = [
  { id: 'hm', label: 'HM-001 Door Details', description: '11 drawings', title: 'HM Door Details' },
  { id: 'hvac', label: 'M-101 Mechanical Details', description: '6 drawings', title: 'HVAC Details' },
  { id: 'floor', label: 'A-100 Floor Plan', description: '1 drawing', title: 'Floor Plan' },
]

export default function UploadPhase({ onNext }: UploadPhaseProps) {
  const [loaded, setLoaded] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Main area */}
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-2">
        {/* Drop zone */}
        <div
          className="border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center py-10 px-4 cursor-pointer hover:border-orange-400 transition-colors mb-4"
          onClick={() => inputRef.current?.click()}
        >
          <UploadCloud size={40} className="text-gray-400 mb-3" />
          <p className="text-sm font-medium text-gray-700 mb-1">Drop PDFs or images here</p>
          <p className="text-xs text-gray-400">or click to browse</p>
          <input
            ref={inputRef}
            type="file"
            accept="image/*,.pdf"
            multiple
            className="hidden"
          />
        </div>

        {/* Load sample drawings button */}
        {!loaded && (
          <button
            onClick={() => setLoaded(true)}
            className="w-full py-2.5 border rounded-xl text-sm font-medium transition-colors mb-4 hover:bg-orange-50"
            style={{ borderColor: '#E8612D', color: '#E8612D' }}
          >
            Load Sample Drawings
          </button>
        )}

        {/* Uploaded drawings list */}
        {loaded && (
          <div className="flex flex-col gap-3">
            {sampleDrawings.map((d) => (
              <div key={d.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 flex items-center gap-3">
                {/* Thumbnail placeholder */}
                <div className="w-16 h-12 bg-gray-200 rounded-lg flex-shrink-0 flex items-center justify-center">
                  <span className="text-xs text-gray-400 text-center leading-tight px-1">{d.title}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{d.label}</p>
                  <p className="text-xs text-gray-400">{d.description}</p>
                </div>
                <div className="w-2 h-2 rounded-full bg-green-400 flex-shrink-0" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      {loaded && (
        <div className="px-4 pb-4 pt-2 flex justify-end">
          <button
            onClick={onNext}
            className="px-5 py-2.5 rounded-xl text-white text-sm font-semibold transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#E8612D' }}
          >
            Generate Estimate →
          </button>
        </div>
      )}
    </div>
  )
}
