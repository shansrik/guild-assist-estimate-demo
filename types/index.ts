export type Message = {
  id: string
  role: 'bot' | 'user'
  content: string
  image?: string
  timestamp: string
}
