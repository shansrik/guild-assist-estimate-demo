'use client'
import { useState } from 'react'
import { UploadCloud, FileText } from 'lucide-react'

interface Props { onNext: () => void }

const sampleDrawings = [
  { name: 'HM-001 Door Details', sheets: '11 drawings', size: '2.4 MB' },
  { name: 'M-101 Mechanical Details', sheets: '6 drawings', size: '1.8 MB' },
  { name: 'A-100 Floor Plan', sheets: '1 drawing', size: '3.1 MB' },
]

export default function UploadPhase({ onNext }: Props) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="flex flex-col flex-1 p-4 gap-4">
      {!loaded ? (
        <div className="flex-1 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center gap-3 text-center p-6 bg-gray-50">
          <UploadCloud size={40} className="text-gray-300" />
          <div>
            <p className="text-sm font-medium text-gray-600">Drop PDFs or images here</p>
            <p className="text-xs text-gray-400 mt-1">or click to browse</p>
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto space-y-2">
          {sampleDrawings.map((d) => (
            <div key={d.name} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3 border border-gray-100">
              <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                <FileText size={20} className="text-gray-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 truncate">{d.name}</p>
                <p className="text-xs text-gray-400">{d.sheets} · {d.size}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loaded && (
        <button
          onClick={() => setLoaded(true)}
          className="w-full py-2.5 text-sm font-medium rounded-xl border-2 text-center transition-colors"
          style={{ borderColor: '#C4622B', color: '#C4622B' }}
        >
          Load Sample Drawings
        </button>
      )}

      {loaded && (
        <button
          onClick={onNext}
          className="w-full py-3 text-sm font-semibold rounded-xl text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: '#C4622B' }}
        >
          Generate Estimate →
        </button>
      )}
    </div>
  )
}
