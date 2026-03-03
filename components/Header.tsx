'use client'
import { Menu } from 'lucide-react'

interface HeaderProps {
  onHamburger: () => void
  onFileSearch: () => void
}

export default function Header({ onHamburger }: HeaderProps) {
  return (
    <div className="flex items-center justify-between px-4 py-3 border-b bg-white">
      <button onClick={onHamburger} className="flex items-center gap-2 text-gray-600">
        <Menu size={22} />
        <span className="text-sm font-medium text-gray-700">Chat</span>
      </button>
      <div className="flex items-center gap-2">
        <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
        <span className="text-sm">DM with <span className="font-bold text-gray-900">Guild Assist</span></span>
      </div>
      <button className="text-sm text-gray-500 hover:text-gray-700">Sign Out</button>
    </div>
  )
}
