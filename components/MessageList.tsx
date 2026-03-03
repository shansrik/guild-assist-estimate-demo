'use client'

import { useEffect, useRef } from 'react'
import MessageBubble, { Message } from './MessageBubble'

export const initialMessages: Message[] = [
  {
    id: '1',
    role: 'bot',
    content: "Hi! I'm Guild Assist. I can help you with project management, scheduling, and construction estimates. What can I help you with today?",
    timestamp: '9:01 AM'
  },
  {
    id: '2',
    role: 'user',
    content: "Can you schedule an inspection for the Joliet warehouse project for next Tuesday?",
    timestamp: '9:03 AM'
  },
  {
    id: '3',
    role: 'bot',
    content: "I've scheduled the inspection for Tuesday, March 10th at 10:00 AM at the Joliet warehouse. I've notified the inspector and project manager. You'll receive a confirmation email shortly.",
    timestamp: '9:03 AM'
  },
  {
    id: '4',
    role: 'user',
    content: "Great! Also what's the current status on the McKinley Park renovation?",
    timestamp: '9:05 AM'
  },
  {
    id: '5',
    role: 'bot',
    content: "McKinley Park Renovation - Current Status:\n\n• Phase 1 (Demo): ✅ Complete\n• Phase 2 (Framing): 🔄 75% complete, on track\n• Phase 3 (MEP rough-in): ⏳ Scheduled to start 3/15\n• Budget: $1.2M of $1.8M spent (67%)\n• Timeline: On schedule for June 30th completion",
    timestamp: '9:05 AM'
  },
  {
    id: '6',
    role: 'user',
    content: "Can you generate a 3D model from these architectural details?",
    timestamp: '9:08 AM',
    image: 'https://placehold.co/200x150/e8612d/white?text=HM+Door+Details'
  },
  {
    id: '7',
    role: 'bot',
    content: "I've analyzed your architectural drawings and generated 3D visualizations. The door details show a standard HM door frame with CMU wall construction. Shall I generate a full estimate based on these drawings?",
    timestamp: '9:09 AM',
    image: 'https://placehold.co/200x150/1e40af/white?text=3D+Render+Generated'
  }
]

interface MessageListProps {
  messages: Message[]
}

export default function MessageList({ messages }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div className="flex-1 overflow-y-auto py-4 bg-gray-50">
      {messages.map((msg) => (
        <MessageBubble key={msg.id} message={msg} />
      ))}
      <div ref={bottomRef} />
    </div>
  )
}
