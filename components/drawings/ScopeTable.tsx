'use client'
import { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'

const divisions = [
  {
    id: 'div02', name: 'Div 02 - Demolition', labor: '$45,000', material: '$34,805',
    items: [
      { item: 'Interior demo', qty: '8,500 SF', unit: 'SF', notes: 'Remove partitions, ceilings' },
      { item: 'Door/window demo', qty: '24', unit: 'EA', notes: 'HM doors and frames' },
      { item: 'CMU knee wall removal', qty: '180 LF', unit: 'LF', notes: 'Exterior perimeter' },
      { item: 'Floor finish removal', qty: '6,200 SF', unit: 'SF', notes: 'VCT and carpet' },
      { item: 'ACT ceiling removal', qty: '7,800 SF', unit: 'SF', notes: 'Include grid' },
    ]
  },
  {
    id: 'div03', name: 'Div 03 - Concrete', labor: '$38,000', material: '$27,470',
    items: [
      { item: 'SOG 6" w/WWF', qty: '1,200 SF', unit: 'SF', notes: '4000 PSI' },
      { item: 'Flatwork - sidewalk', qty: '840 SF', unit: 'SF', notes: '4" thick broom finish' },
      { item: 'Curb & gutter', qty: '180 LF', unit: 'LF', notes: 'Type B vertical' },
      { item: 'RTU equipment pad', qty: '4', unit: 'EA', notes: '6" thick, 4000 PSI' },
    ]
  },
  {
    id: 'div04', name: 'Div 04 - Masonry (CMU)', labor: '$48,000', material: '$32,940',
    items: [
      { item: '8" CMU wall', qty: '3,200 SF', unit: 'SF', notes: 'Standard weight' },
      { item: 'Bond beam', qty: '240 LF', unit: 'LF', notes: 'Every 4th course' },
      { item: 'Steel lintels', qty: '18', unit: 'EA', notes: 'Various spans' },
    ]
  },
  {
    id: 'div05', name: 'Div 05 - Metals/Framing', labor: '$55,000', material: '$47,580',
    items: [
      { item: '6" exterior studs 16" OC', qty: '4,800 SF', unit: 'SF', notes: '20 ga' },
      { item: '3-5/8" interior studs', qty: '6,200 SF', unit: 'SF', notes: '25 ga' },
      { item: 'Misc structural steel', qty: '8,400', unit: 'LB', notes: 'HSS columns/beams' },
    ]
  },
  {
    id: 'div31', name: 'Div 31/33 - Utilities', labor: '$24,000', material: '$18,000',
    items: [
      { item: '4" sanitary sewer', qty: '180 LF', unit: 'LF', notes: 'PVC SDR 35' },
      { item: '2" domestic water', qty: '120 LF', unit: 'LF', notes: 'Type L copper' },
      { item: 'Gas line extension', qty: '60 LF', unit: 'LF', notes: '2" steel, yellow' },
    ]
  },
]

export default function ScopeTable() {
  const [expanded, setExpanded] = useState<Set<string>>(new Set())
  const toggle = (id: string) => setExpanded(prev => {
    const next = new Set(prev)
    next.has(id) ? next.delete(id) : next.add(id)
    return next
  })

  return (
    <div className="mb-4">
      <h3 className="text-sm font-semibold text-gray-900 mb-2">Final Scope of Work + Cost Estimate</h3>
      <div className="border border-gray-200 rounded-xl overflow-hidden">
        <div className="grid grid-cols-[1fr_auto_auto_auto] bg-gray-50 px-3 py-2 text-[10px] font-semibold text-gray-500 uppercase tracking-wide border-b">
          <span>Division</span>
          <span className="px-2">Labor</span>
          <span className="px-2">Material</span>
          <span className="w-5" />
        </div>
        {divisions.map((div) => (
          <div key={div.id}>
            <button
              onClick={() => toggle(div.id)}
              className="w-full grid grid-cols-[1fr_auto_auto_auto] px-3 py-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-0 transition-colors"
            >
              <span className="text-xs font-medium text-gray-800">{div.name}</span>
              <span className="text-xs text-gray-600 px-2">{div.labor}</span>
              <span className="text-xs text-gray-600 px-2">{div.material}</span>
              <span className="text-gray-400">
                {expanded.has(div.id) ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </span>
            </button>
            {expanded.has(div.id) && (
              <div className="bg-gray-50 border-b border-gray-100">
                <div className="grid grid-cols-[2fr_1fr_auto_2fr] px-4 py-1.5 text-[9px] font-semibold text-gray-400 uppercase tracking-wide">
                  <span>Item</span><span>Qty</span><span>Unit</span><span>Notes</span>
                </div>
                {div.items.map((item, i) => (
                  <div key={i} className="grid grid-cols-[2fr_1fr_auto_2fr] px-4 py-2 border-t border-gray-100 text-xs text-gray-600">
                    <span className="font-medium text-gray-700">{item.item}</span>
                    <span>{item.qty}</span>
                    <span className="px-2">{item.unit}</span>
                    <span className="text-gray-400">{item.notes}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
        <div className="grid grid-cols-[1fr_auto_auto_auto] bg-gray-50 px-3 py-2.5 border-t-2 border-gray-200">
          <span className="text-xs font-bold text-gray-800">Total</span>
          <span className="text-xs font-bold text-gray-800 px-2">$210,000</span>
          <span className="text-xs font-bold text-gray-800 px-2">$160,795</span>
          <span className="w-5" />
        </div>
      </div>
    </div>
  )
}
