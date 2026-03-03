'use client'

export default function EstimateCard() {
  return (
    <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-4">
      <p className="text-xs font-medium text-green-700 mb-1">Preliminary Estimate</p>
      <p className="text-3xl font-bold text-green-800 mb-3">$370,795</p>
      <hr className="border-green-200 mb-3" />
      <p className="text-sm text-gray-600">I have a few questions to refine this estimate:</p>
    </div>
  )
}
