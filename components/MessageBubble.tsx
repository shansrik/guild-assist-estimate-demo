import { Message } from '@/types'

interface Props { message: Message }

export default function MessageBubble({ message }: Props) {
  const isBot = message.role === 'bot'

  if (isBot) {
    return (
      <div className="flex flex-col items-start mb-4 px-3">
        <span className="text-xs font-semibold mb-1" style={{ color: '#C4622B' }}>
          Guild Assist
        </span>
        <div className="bg-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%]">
          <p className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">{message.content}</p>
          {message.image && (
            <img src={message.image} alt="" className="mt-2 rounded-lg max-w-full" />
          )}
        </div>
        <span className="text-[10px] text-gray-400 mt-1 ml-1">{message.timestamp}</span>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-end mb-4 px-3">
      <div className="rounded-2xl rounded-tr-sm px-4 py-3 max-w-[85%]" style={{ backgroundColor: '#C4622B' }}>
        <p className="text-sm text-white whitespace-pre-wrap leading-relaxed">{message.content}</p>
        {message.image && (
          <img src={message.image} alt="" className="mt-2 rounded-lg max-w-full" />
        )}
      </div>
      <span className="text-[10px] text-gray-400 mt-1 mr-1">{message.timestamp}</span>
    </div>
  )
}
