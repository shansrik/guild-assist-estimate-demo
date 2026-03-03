'use client'
import { useState } from 'react'
import Header from './Header'
import WeatherBanner from './WeatherBanner'
import MessageList from './MessageList'
import InputBar from './InputBar'
import Sidebar from './Sidebar'
import EditorView from './EditorView'
import DrawingsOverlay from './drawings/DrawingsOverlay'
import { Message } from '@/types'

const initialMessages: Message[] = [
  {
    id: '1',
    role: 'bot',
    content: "Hi! I'm Guild Assist. I can help you with project management, scheduling, and construction estimates. What can I help you with today?",
    timestamp: '9:01 AM'
  },
  {
    id: '2',
    role: 'user',
    content: "No problem 👍\nWhen you're ready, just send:\n- Logo image\n- Phone + website\n- Sub names\n\nI'll have the banner ready to go.",
    timestamp: '9:03 AM'
  },
  {
    id: '3',
    role: 'user',
    content: "Can you please create a job under KClean Up for 402 Allen Street, Joliet 60436 and add a task for an appointment at 4 PM today?",
    timestamp: '9:04 AM'
  },
  {
    id: '4',
    role: 'bot',
    content: "Here's everything laid out so it's quick to add:\n\nJob: KClean Up\nAddress: 402 Allen Street, Joliet, IL 60436\nTask: Appointment at 4:00 PM today\n\nLet me know if you want this turned into a reusable template for future jobs.",
    timestamp: '9:05 AM'
  },
]

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [drawingsOpen, setDrawingsOpen] = useState(false)
  const [view, setView] = useState<'chat' | 'editor'>('chat')

  const handleSend = (text: string) => {
    const newMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    }
    setMessages(prev => [...prev, newMsg])
  }

  return (
    <>
      <Header onHamburger={() => setSidebarOpen(true)} onFileSearch={() => setDrawingsOpen(true)} />
      <WeatherBanner />
      {view === 'chat' ? (
        <MessageList messages={messages} />
      ) : (
        <EditorView messages={messages} />
      )}
      <InputBar onFileSearch={() => setDrawingsOpen(true)} onSend={handleSend} />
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
    </>
  )
}
