'use client'
import { useState } from 'react'
import { Check } from 'lucide-react'

export default function DownloadButton() {
  const [downloaded, setDownloaded] = useState(false)

  return (
    <button
      onClick={() => setDownloaded(true)}
      className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all mb-6 ${
        downloaded
          ? 'bg-green-500 text-white'
          : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-gray-300'
      }`}
    >
      {downloaded ? (
        <><Check size={16} /> Downloaded!</>
      ) : (
        <>
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-green-600" fill="currentColor">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"/>
            <polyline points="14,2 14,8 20,8" fill="none" stroke="white" strokeWidth="1.5"/>
            <line x1="8" y1="13" x2="16" y2="13" stroke="white" strokeWidth="1.5"/>
            <line x1="8" y1="17" x2="16" y2="17" stroke="white" strokeWidth="1.5"/>
          </svg>
          Download Estimate (.xlsx)
        </>
      )}
    </button>
  )
}
