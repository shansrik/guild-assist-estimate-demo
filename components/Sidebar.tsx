'use client'

import { X } from 'lucide-react'

interface SidebarProps {
  onClose: () => void
  view: 'chat' | 'editor'
  onViewChange: (v: 'chat' | 'editor') => void
}

export default function Sidebar({ onClose, view, onViewChange }: SidebarProps) {
  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative w-64 h-full bg-white flex flex-col shadow-xl z-10">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-4 border-b">
          <span className="font-bold text-gray-900">Guild Assist</span>
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-gray-100 transition-colors"
            aria-label="Close sidebar"
          >
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="px-3 py-4 flex flex-col gap-1">
          <button
            onClick={() => { onViewChange('chat'); onClose() }}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              view === 'chat'
                ? 'text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
            style={view === 'chat' ? { backgroundColor: '#E8612D' } : {}}
          >
            Chat
          </button>
          <button
            onClick={() => { onViewChange('editor'); onClose() }}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              view === 'editor'
                ? 'text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
            style={view === 'editor' ? { backgroundColor: '#E8612D' } : {}}
          >
            Editor
          </button>
        </nav>

        {/* About */}
        <div className="px-4 py-4 border-t mt-auto">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            About
          </h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            Guild Assist is an AI-powered construction estimation assistant. Ask about project status, scheduling, and cost estimates.
          </p>
        </div>
      </div>
    </div>
  )
}
