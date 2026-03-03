'use client'

export type Message = {
  id: string
  role: 'bot' | 'user'
  content: string
  image?: string
  timestamp: string
}

interface MessageBubbleProps {
  message: Message
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isBot = message.role === 'bot'

  if (isBot) {
    return (
      <div className="flex flex-col items-start mb-4 px-4">
        <span className="text-xs font-semibold mb-1" style={{ color: '#E8612D' }}>
          Guild Assist
        </span>
        <div className="bg-white shadow rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%]">
          <p className="text-sm text-gray-800 whitespace-pre-wrap">{message.content}</p>
          {message.image && (
            <img
              src={message.image}
              alt="Attached"
              className="mt-2 rounded-lg max-w-full"
            />
          )}
        </div>
        <span className="text-xs text-gray-400 mt-1">{message.timestamp}</span>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-end mb-4 px-4">
      <div className="bg-blue-600 text-white rounded-2xl rounded-tr-sm px-4 py-3 max-w-[85%]">
        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
        {message.image && (
          <img
            src={message.image}
            alt="Attached"
            className="mt-2 rounded-lg max-w-full"
          />
        )}
      </div>
      <span className="text-xs text-gray-400 mt-1">{message.timestamp}</span>
    </div>
  )
}
