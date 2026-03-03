'use client'

import { useState } from 'react'
import EstimateCard from './EstimateCard'
import ClarifyingQuestions from './ClarifyingQuestions'
import ThreeDVisuals from './ThreeDVisuals'
import ScopeTable from './ScopeTable'
import DownloadButton from './DownloadButton'

export default function ResultsPhase() {
  const [allAnswered, setAllAnswered] = useState(false)

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4">
      <EstimateCard />
      <ClarifyingQuestions onAllAnswered={() => setAllAnswered(true)} />
      {allAnswered && (
        <>
          <ThreeDVisuals />
          <ScopeTable />
          <DownloadButton />
        </>
      )}
    </div>
  )
}
