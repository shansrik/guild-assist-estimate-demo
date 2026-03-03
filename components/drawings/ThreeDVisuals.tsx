'use client'
import { useState } from 'react'
import { X, ZoomIn, ZoomOut } from 'lucide-react'

const cards = [
  { label: 'Wall Section', caption: 'TPO roof · Metal panels · Storefront', from: '#1e3a5f', to: '#2563eb' },
  { label: 'RTU Support', caption: 'Steel framing · Two conditions', from: '#374151', to: '#6b7280' },
  { label: 'Door Detail', caption: 'CMU wall · HM door · Air barrier', from: '#44403c', to: '#78716c' },
]

export default function ThreeDVisuals() {
  const [selected, setSelected] = useState<number | null>(null)
  const [zoom, setZoom] = useState(100)

  return (
    <div className="mb-4">
      <div className="flex items-baseline gap-2 mb-2">
        <h3 className="text-sm font-semibold text-gray-900">3D Visuals</h3>
        <span className="text-xs text-gray-400">Click to expand</span>
      </div>
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
        {cards.map((c, i) => (
          <div
            key={i}
            onClick={() => { setSelected(i); setZoom(100) }}
            className="flex-shrink-0 w-36 rounded-xl overflow-hidden shadow-sm cursor-pointer hover:shadow-md transition-shadow"
          >
            <div
              className="h-24 flex items-end p-2"
              style={{ background: `linear-gradient(135deg, ${c.from}, ${c.to})` }}
            >
              <span className="text-white text-xs font-semibold">{c.label}</span>
            </div>
            <div className="bg-white px-2 py-1.5">
              <p className="text-[10px] text-gray-500 leading-tight">{c.caption}</p>
            </div>
          </div>
        ))}
      </div>

      {selected !== null && (
        <div className="fixed inset-0 z-[60] bg-black/90 flex flex-col items-center justify-center">
          <div className="bg-white rounded-2xl overflow-hidden w-80">
            <div
              className="h-64 transition-transform"
              style={{
                background: `linear-gradient(135deg, ${cards[selected].from}, ${cards[selected].to})`,
                transform: `scale(${zoom/100})`,
              }}
            />
            <div className="p-3 flex items-center justify-between">
              <span className="text-sm font-semibold">{cards[selected].label}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setZoom(z => Math.max(50, z - 25))}
                  className="w-8 h-8 rounded-full border flex items-center justify-center"
                >
                  <ZoomOut size={14} />
                </button>
                <span className="text-xs text-gray-500 w-10 text-center">{zoom}%</span>
                <button
                  onClick={() => setZoom(z => Math.min(300, z + 25))}
                  className="w-8 h-8 rounded-full border flex items-center justify-center"
                >
                  <ZoomIn size={14} />
                </button>
              </div>
            </div>
          </div>
          <button
            onClick={() => setSelected(null)}
            className="mt-4 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white"
          >
            <X size={20} />
          </button>
        </div>
      )}
    </div>
  )
}
