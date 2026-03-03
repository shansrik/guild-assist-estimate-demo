'use client'

import { GripVertical, X, Plus } from 'lucide-react'
import { Message } from './MessageBubble'

interface EditorViewProps {
  messages: Message[]
}

export default function EditorView({ messages }: EditorViewProps) {
  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-4">
      <h2 className="text-sm font-semibold text-gray-700 mb-3">Conversation Editor</h2>
      <div className="flex flex-col gap-2">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className="bg-white rounded-xl shadow-sm border border-gray-100 px-3 py-3 flex items-start gap-2"
          >
            {/* Drag handle */}
            <button className="mt-0.5 cursor-grab active:cursor-grabbing flex-shrink-0">
              <GripVertical size={16} className="text-gray-300" />
            </button>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                    msg.role === 'bot'
                      ? 'bg-orange-100 text-orange-700'
                      : 'bg-blue-100 text-blue-700'
                  }`}
                >
                  {msg.role === 'bot' ? 'Guild Assist' : 'User'}
                </span>
                <span className="text-xs text-gray-400">{msg.timestamp}</span>
              </div>
              <p className="text-xs text-gray-600 truncate">{msg.content}</p>
            </div>

            {/* Delete button */}
            <button
              className="flex-shrink-0 p-1 rounded-md hover:bg-red-50 transition-colors"
              aria-label="Delete message"
            >
              <X size={14} className="text-gray-400 hover:text-red-400" />
            </button>
          </div>
        ))}
      </div>

      {/* Add Message button */}
      <button
        className="mt-4 w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-gray-200 rounded-xl text-sm text-gray-500 hover:border-orange-300 hover:text-orange-500 transition-colors"
      >
        <Plus size={16} />
        Add Message
      </button>
    </div>
  )
}
