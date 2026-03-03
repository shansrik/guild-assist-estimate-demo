'use client'

import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'

export default function DownloadButton() {
  const [downloaded, setDownloaded] = useState(false)

  return (
    <div className="mb-6">
      <button
        onClick={() => setDownloaded(true)}
        className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-sm border-2 transition-all ${
          downloaded
            ? 'bg-green-500 border-green-500 text-white'
            : 'bg-white border-gray-200 text-gray-700 hover:border-orange-300'
        }`}
      >
        {downloaded ? (
          <>
            <CheckCircle2 size={18} className="text-white" />
            Downloaded!
          </>
        ) : (
          <>
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5 text-green-700"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" />
              <path d="M14 2v6h6" />
              <path
                d="M8 13h2m0 0l2 4m-2-4 2-4m2 4h2"
                stroke="white"
                strokeWidth="1.5"
                fill="none"
              />
            </svg>
            Download Estimate (.xlsx)
          </>
        )}
      </button>
    </div>
  )
}
