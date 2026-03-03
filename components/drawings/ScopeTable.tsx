'use client'

import { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'

interface ScopeItem {
  item: string
  qty: string
  unit: string
  notes: string
}

interface Division {
  id: string
  name: string
  labor: string
  material: string
  items: ScopeItem[]
}

const divisions: Division[] = [
  {
    id: 'div02',
    name: 'Div 02 - Demolition',
    labor: '$45,000',
    material: '$34,805',
    items: [
      { item: 'Interior demo', qty: '8,500 SF', unit: 'SF', notes: 'Remove partitions, ceilings' },
      { item: 'Door/window demo', qty: '24', unit: 'EA', notes: 'HM doors and frames' },
      { item: 'CMU knee wall removal', qty: '180 LF', unit: 'LF', notes: 'Exterior perimeter' },
      { item: 'Floor finish removal', qty: '6,200 SF', unit: 'SF', notes: 'VCT and carpet' },
      { item: 'ACT ceiling removal', qty: '7,800 SF', unit: 'SF', notes: 'Include grid' },
      { item: 'Facade demo', qty: '2,400 SF', unit: 'SF', notes: 'EIFS system' },
      { item: 'Concrete saw cutting', qty: '240 LF', unit: 'LF', notes: 'Slab penetrations' },
      { item: 'Asphalt removal', qty: '4,500 SF', unit: 'SF', notes: 'Parking area' },
      { item: 'Slab demo', qty: '1,200 SF', unit: 'SF', notes: 'Loading dock area' },
      { item: 'Haul-off', qty: '45', unit: 'CY', notes: 'Debris removal' },
      { item: 'Dumpster rental', qty: '3', unit: 'MO', notes: '30-yard containers' },
      { item: 'Site cleanup', qty: '1', unit: 'LS', notes: 'Final clean' },
    ]
  },
  {
    id: 'div03',
    name: 'Div 03 - Concrete',
    labor: '$38,000',
    material: '$27,470',
    items: [
      { item: 'SOG 6" w/WWF', qty: '1,200 SF', unit: 'SF', notes: '4000 PSI' },
      { item: 'Flatwork - sidewalk', qty: '840 SF', unit: 'SF', notes: '4" thick broom finish' },
      { item: 'Curb & gutter', qty: '180 LF', unit: 'LF', notes: 'Type B vertical' },
      { item: 'RTU equipment pad', qty: '4', unit: 'EA', notes: '6" thick, 4000 PSI' },
      { item: 'Bollard footings', qty: '8', unit: 'EA', notes: '12" dia, 36" deep' },
    ]
  },
  {
    id: 'div04',
    name: 'Div 04 - Masonry (CMU)',
    labor: '$48,000',
    material: '$32,940',
    items: [
      { item: '8" CMU wall', qty: '3,200 SF', unit: 'SF', notes: 'Standard weight' },
      { item: 'Bond beam', qty: '240 LF', unit: 'LF', notes: 'Every 4th course' },
      { item: 'Steel lintels', qty: '18', unit: 'EA', notes: 'Various spans' },
      { item: 'Control joints', qty: '120 LF', unit: 'LF', notes: 'Sealant + backer rod' },
      { item: 'Grout fill', qty: '1,800 SF', unit: 'SF', notes: 'Solid grout at jambs' },
    ]
  },
  {
    id: 'div05',
    name: 'Div 05 - Metals/Framing',
    labor: '$55,000',
    material: '$47,580',
    items: [
      { item: '6" exterior studs 16" OC', qty: '4,800 SF', unit: 'SF', notes: '20 ga' },
      { item: '3-5/8" interior studs', qty: '6,200 SF', unit: 'SF', notes: '25 ga' },
      { item: 'Misc structural steel', qty: '8,400', unit: 'LB', notes: 'HSS columns/beams' },
      { item: 'Shelf angle', qty: '240 LF', unit: 'LF', notes: 'L4x4 galvanized' },
      { item: '3" metal deck', qty: '2,800 SF', unit: 'SF', notes: '20 ga, galvanized' },
    ]
  },
  {
    id: 'div31',
    name: 'Div 31/33 - Utilities',
    labor: '$24,000',
    material: '$18,000',
    items: [
      { item: '4" sanitary sewer', qty: '180 LF', unit: 'LF', notes: 'PVC SDR 35' },
      { item: '2" domestic water', qty: '120 LF', unit: 'LF', notes: 'Type L copper' },
      { item: '12" storm drain', qty: '90 LF', unit: 'LF', notes: 'RCP, Class III' },
      { item: 'Excavation/trenching', qty: '390 LF', unit: 'LF', notes: 'Machine excavation' },
      { item: 'Gas line extension', qty: '60 LF', unit: 'LF', notes: '2" steel, yellow' },
    ]
  },
]

export default function ScopeTable() {
  const [expanded, setExpanded] = useState<Set<string>>(new Set())

  const toggleExpand = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  return (
    <div className="mb-4">
      <h3 className="font-semibold text-gray-800 mb-3">Final Scope of Work + Cost Estimate</h3>

      <div className="rounded-xl overflow-hidden border border-gray-200">
        {/* Header row */}
        <div className="grid grid-cols-[1fr_auto_auto_auto] bg-gray-100 text-xs font-semibold text-gray-500 px-3 py-2 gap-2">
          <span>Scope Item</span>
          <span className="text-right w-20">Labor</span>
          <span className="text-right w-20">Material</span>
          <span className="w-5" />
        </div>

        {/* Division rows */}
        {divisions.map((div) => (
          <div key={div.id} className="border-t border-gray-100">
            {/* Main row */}
            <button
              className="w-full grid grid-cols-[1fr_auto_auto_auto] px-3 py-3 gap-2 hover:bg-gray-50 transition-colors text-left"
              onClick={() => toggleExpand(div.id)}
            >
              <span className="text-sm font-medium text-gray-800">{div.name}</span>
              <span className="text-sm text-gray-600 text-right w-20">{div.labor}</span>
              <span className="text-sm text-gray-600 text-right w-20">{div.material}</span>
              <span className="w-5 flex items-center justify-center">
                {expanded.has(div.id)
                  ? <ChevronDown size={14} className="text-gray-400" />
                  : <ChevronRight size={14} className="text-gray-400" />
                }
              </span>
            </button>

            {/* Expanded sub-items */}
            {expanded.has(div.id) && (
              <div className="bg-gray-50 border-t border-gray-100">
                {/* Sub-header */}
                <div className="grid grid-cols-[1fr_auto_auto_auto] px-5 py-1.5 text-xs font-semibold text-gray-400 gap-2">
                  <span>Item</span>
                  <span className="w-20 text-right">Qty</span>
                  <span className="w-12 text-right">Unit</span>
                  <span className="w-5" />
                </div>
                {div.items.map((item, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-[1fr_auto_auto_auto] px-5 py-1.5 gap-2 border-t border-gray-100"
                  >
                    <div>
                      <p className="text-xs text-gray-700">{item.item}</p>
                      <p className="text-xs text-gray-400">{item.notes}</p>
                    </div>
                    <span className="text-xs text-gray-600 w-20 text-right">{item.qty}</span>
                    <span className="text-xs text-gray-500 w-12 text-right">{item.unit}</span>
                    <span className="w-5" />
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* Footer totals */}
        <div className="grid grid-cols-[1fr_auto_auto_auto] px-3 py-3 gap-2 border-t-2 border-gray-300 bg-gray-50">
          <span className="text-sm font-bold text-gray-900">Total</span>
          <span className="text-sm font-bold text-gray-900 text-right w-20">$210,000</span>
          <span className="text-sm font-bold text-gray-900 text-right w-20">$160,795</span>
          <span className="w-5" />
        </div>
      </div>
    </div>
  )
}
