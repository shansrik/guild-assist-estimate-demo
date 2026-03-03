import ChatInterface from '@/components/ChatInterface'

export default function Home() {
  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-sm h-screen bg-white flex flex-col overflow-hidden shadow-2xl">
        <ChatInterface />
      </div>
    </main>
  )
}
