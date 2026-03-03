'use client'

import { Menu, FileSearch } from 'lucide-react'

interface HeaderProps {
  onHamburger: () => void
  onFileSearch: () => void
}

export default function Header({ onHamburger, onFileSearch }: HeaderProps) {
  return (
    <div className="bg-white border-b px-4 py-3 flex items-center justify-between">
      <button
        onClick={onHamburger}
        className="p-1 rounded-md hover:bg-gray-100 transition-colors"
        aria-label="Open menu"
      >
        <Menu size={22} className="text-gray-700" />
      </button>

      <div className="flex flex-col items-center">
        <span className="font-bold text-gray-900 text-sm">DM with Guild Assist</span>
        <div className="flex items-center gap-1 mt-0.5">
          <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span>
          <span className="text-xs text-gray-500">Online</span>
        </div>
      </div>

      <button
        onClick={onFileSearch}
        className="p-1 rounded-md hover:bg-gray-100 transition-colors"
        aria-label="Search drawings"
      >
        <FileSearch size={22} className="text-gray-700" />
      </button>
    </div>
  )
}
