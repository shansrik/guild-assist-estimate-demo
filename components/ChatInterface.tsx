'use client'

import { useState } from 'react'
import Header from './Header'
import WeatherBanner from './WeatherBanner'
import MessageList, { initialMessages } from './MessageList'
import InputBar from './InputBar'
import Sidebar from './Sidebar'
import EditorView from './EditorView'
import DrawingsOverlay from './drawings/DrawingsOverlay'
import { Message } from './MessageBubble'

export default function ChatInterface() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [drawingsOpen, setDrawingsOpen] = useState(false)
  const [view, setView] = useState<'chat' | 'editor'>('chat')
  const [messages, setMessages] = useState<Message[]>(initialMessages)

  const handleSend = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    }
    setMessages((prev) => [...prev, newMessage])
  }

  return (
    <div
      className="flex flex-col bg-white w-full max-w-md"
      style={{ height: '100dvh' }}
    >
      <Header
        onHamburger={() => setSidebarOpen(true)}
        onFileSearch={() => setDrawingsOpen(true)}
      />
      <WeatherBanner />

      {/* Main content area */}
      {view === 'chat' ? (
        <MessageList messages={messages} />
      ) : (
        <EditorView messages={messages} />
      )}

      <InputBar
        onFileSearch={() => setDrawingsOpen(true)}
        onSend={handleSend}
      />

      {/* Overlays */}
      {sidebarOpen && (
        <Sidebar
          onClose={() => setSidebarOpen(false)}
          view={view}
          onViewChange={setView}
        />
      )}

      {drawingsOpen && (
        <DrawingsOverlay onClose={() => setDrawingsOpen(false)} />
      )}
    </div>
  )
}
