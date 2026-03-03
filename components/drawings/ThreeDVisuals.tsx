'use client'

import { useState } from 'react'
import { X, ZoomIn, ZoomOut } from 'lucide-react'

interface VisualCard {
  id: string
  gradientFrom: string
  gradientTo: string
  label: string
  caption: string
}

const cards: VisualCard[] = [
  {
    id: 'wall',
    gradientFrom: 'from-blue-900',
    gradientTo: 'to-blue-600',
    label: 'Wall Section',
    caption: 'TPO roof · Metal panels · Storefront'
  },
  {
    id: 'rtu',
    gradientFrom: 'from-slate-700',
    gradientTo: 'to-slate-500',
    label: 'RTU Support',
    caption: 'Steel framing · Two conditions'
  },
  {
    id: 'door',
    gradientFrom: 'from-stone-700',
    gradientTo: 'to-stone-500',
    label: 'Door Detail',
    caption: 'CMU wall · HM door · Air barrier'
  }
]

export default function ThreeDVisuals() {
  const [selectedCard, setSelectedCard] = useState<VisualCard | null>(null)
  const [zoom, setZoom] = useState(100)

  const handleZoomIn = () => setZoom((z) => Math.min(z + 25, 300))
  const handleZoomOut = () => setZoom((z) => Math.max(z - 25, 50))

  return (
    <div className="mb-4">
      <div className="flex items-baseline gap-2 mb-2">
        <span className="font-semibold text-gray-800">3D Visuals</span>
        <span className="text-xs text-gray-500">Click to expand</span>
      </div>

      {/* Horizontal scroll row */}
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
        {cards.map((card) => (
          <div
            key={card.id}
            className="w-40 flex-shrink-0 rounded-xl overflow-hidden shadow-sm cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => { setSelectedCard(card); setZoom(100) }}
          >
            <div
              className={`h-28 bg-gradient-to-br ${card.gradientFrom} ${card.gradientTo} flex items-center justify-center`}
            >
              <span className="text-white text-sm font-semibold text-center px-2">{card.label}</span>
            </div>
            <div className="bg-white px-2 py-1.5">
              <p className="text-xs text-gray-500">{card.caption}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedCard && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[60]">
          <div className="bg-white rounded-2xl overflow-hidden shadow-2xl max-w-sm w-[90vw]">
            {/* Modal header */}
            <div className="flex items-center justify-between px-4 py-3 border-b">
              <span className="font-semibold text-gray-800">{selectedCard.label}</span>
              <button
                onClick={() => setSelectedCard(null)}
                className="p-1 rounded-md hover:bg-gray-100"
              >
                <X size={18} className="text-gray-600" />
              </button>
            </div>

            {/* Image area */}
            <div className="overflow-hidden flex items-center justify-center bg-gray-50 h-64">
              <div
                className={`bg-gradient-to-br ${selectedCard.gradientFrom} ${selectedCard.gradientTo} rounded-lg flex items-center justify-center transition-all`}
                style={{
                  width: `${zoom}%`,
                  height: `${zoom}%`,
                  minWidth: '80px',
                  minHeight: '80px',
                  maxWidth: '100%',
                  maxHeight: '100%'
                }}
              >
                <span className="text-white text-sm font-semibold text-center px-2">
                  {selectedCard.label}
                </span>
              </div>
            </div>

            {/* Zoom controls */}
            <div className="flex items-center justify-center gap-4 px-4 py-3 border-t">
              <button
                onClick={handleZoomOut}
                disabled={zoom <= 50}
                className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-40 transition-colors"
              >
                <ZoomOut size={18} className="text-gray-600" />
              </button>
              <span className="text-sm text-gray-600 w-12 text-center">{zoom}%</span>
              <button
                onClick={handleZoomIn}
                disabled={zoom >= 300}
                className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-40 transition-colors"
              >
                <ZoomIn size={18} className="text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
