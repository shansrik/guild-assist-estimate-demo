'use client'
import { useState } from 'react'
import { Plus, Mic, ArrowUp } from 'lucide-react'

interface Props {
  onFileSearch: () => void
  onSend: (text: string) => void
}

export default function InputBar({ onFileSearch, onSend }: Props) {
  const [text, setText] = useState('')

  const handleSend = () => {
    if (text.trim()) {
      onSend(text.trim())
      setText('')
    }
  }

  return (
    <div className="flex items-center gap-2 px-3 py-3 bg-white border-t">
      <button
        onClick={onFileSearch}
        className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:bg-gray-50 flex-shrink-0"
      >
        <Plus size={18} />
      </button>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && handleSend()}
        placeholder="Type a message..."
        className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm outline-none placeholder:text-gray-400"
      />
      <button className="w-9 h-9 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-50 flex-shrink-0">
        <Mic size={18} />
      </button>
      <button
        onClick={handleSend}
        className="w-9 h-9 rounded-full flex items-center justify-center text-white flex-shrink-0"
        style={{ backgroundColor: '#C4622B' }}
      >
        <ArrowUp size={18} />
      </button>
    </div>
  )
}
