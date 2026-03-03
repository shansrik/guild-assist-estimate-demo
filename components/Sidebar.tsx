'use client'
import { X, MessageSquare, LayoutList } from 'lucide-react'

interface Props {
  onClose: () => void
  view: 'chat' | 'editor'
  onViewChange: (v: 'chat' | 'editor') => void
}

export default function Sidebar({ onClose, view, onViewChange }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-64 bg-white h-full flex flex-col shadow-xl">
        <div className="flex items-center justify-between px-4 py-4 border-b">
          <span className="font-bold text-gray-900">Guild Assist</span>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={20} />
          </button>
        </div>
        <nav className="p-3 flex flex-col gap-1">
          {[
            { id: 'chat', label: 'Chat', icon: MessageSquare },
            { id: 'editor', label: 'Editor', icon: LayoutList },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => onViewChange(id as 'chat' | 'editor')}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                view === id
                  ? 'text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
              style={view === id ? { backgroundColor: '#C4622B' } : {}}
            >
              <Icon size={17} />
              {label}
            </button>
          ))}
        </nav>
        <div className="px-4 py-3 mt-auto border-t">
          <p className="text-xs text-gray-400">AI-powered construction assistant</p>
        </div>
      </div>
    </div>
  )
}
