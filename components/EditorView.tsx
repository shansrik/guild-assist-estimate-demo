'use client'
import { GripVertical, X } from 'lucide-react'
import { Message } from '@/types'

interface Props { messages: Message[] }

export default function EditorView({ messages }: Props) {
  return (
    <div className="flex-1 overflow-y-auto p-3">
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Conversation Editor</p>
      {messages.map(m => (
        <div key={m.id} className="flex items-start gap-2 bg-white border rounded-xl p-3 mb-2 shadow-sm">
          <GripVertical size={16} className="text-gray-300 mt-0.5 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <span className={`text-[10px] font-bold uppercase tracking-wider ${m.role === 'bot' ? 'text-orange-600' : 'text-blue-600'}`}>
              {m.role === 'bot' ? 'Guild Assist' : 'You'}
            </span>
            <p className="text-xs text-gray-600 truncate mt-0.5">{m.content}</p>
          </div>
          <button className="text-gray-300 hover:text-gray-500 flex-shrink-0">
            <X size={14} />
          </button>
        </div>
      ))}
      <button
        className="w-full mt-2 py-2 text-sm rounded-xl border-2 border-dashed border-gray-200 text-gray-400 hover:border-orange-300 hover:text-orange-500 transition-colors"
      >
        + Add Message
      </button>
    </div>
  )
}
