'use client'

import { useState } from 'react'
import { Plus, FileSearch, Mic, Send } from 'lucide-react'

interface InputBarProps {
  onFileSearch: () => void
  onSend: (text: string) => void
}

export default function InputBar({ onFileSearch, onSend }: InputBarProps) {
  const [inputText, setInputText] = useState('')

  const handleSend = () => {
    if (inputText.trim()) {
      onSend(inputText.trim())
      setInputText('')
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend()
    }
  }

  return (
    <div className="bg-white border-t px-3 py-2 flex items-center gap-2">
      <button className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-50 transition-colors flex-shrink-0">
        <Plus size={16} className="text-gray-500" />
      </button>

      <button
        onClick={onFileSearch}
        className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-50 transition-colors flex-shrink-0"
        aria-label="Search drawings"
      >
        <FileSearch size={16} className="text-gray-500" />
      </button>

      <input
        type="text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Message Guild Assist..."
        className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm text-gray-800 placeholder-gray-400 outline-none focus:ring-2 focus:ring-orange-200"
      />

      <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors flex-shrink-0">
        <Mic size={16} className="text-gray-500" />
      </button>

      <button
        onClick={handleSend}
        className="w-8 h-8 flex items-center justify-center rounded-full flex-shrink-0 transition-colors hover:opacity-90"
        style={{ backgroundColor: '#E8612D' }}
        aria-label="Send message"
      >
        <Send size={14} className="text-white" />
      </button>
    </div>
  )
}
