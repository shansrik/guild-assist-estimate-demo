'use client'

const hours = [
  { time: '8 AM', icon: '☀️', temp: 34 },
  { time: '9 AM', icon: '🌤️', temp: 36 },
  { time: '10 AM', icon: '⛅', temp: 39 },
  { time: '11 AM', icon: '🌥️', temp: 42 },
  { time: '12 PM', icon: '☁️', temp: 44 },
  { time: '1 PM', icon: '🌦️', temp: 45 },
  { time: '2 PM', icon: '🌧️', temp: 43 },
  { time: '3 PM', icon: '🌦️', temp: 41 },
  { time: '4 PM', icon: '⛅', temp: 39 },
  { time: '5 PM', icon: '🌤️', temp: 37 },
  { time: '6 PM', icon: '🌙', temp: 35 },
  { time: '7 PM', icon: '🌙', temp: 33 },
]

export default function WeatherBanner() {
  return (
    <div className="bg-blue-50 border-b overflow-x-auto no-scrollbar">
      <div className="flex px-3 py-2 gap-1" style={{ minWidth: 'max-content' }}>
        <div className="flex items-center mr-2 pr-2 border-r border-blue-200">
          <span className="text-xs text-gray-500 font-medium">Joliet, IL</span>
        </div>
        {hours.map((h) => (
          <div
            key={h.time}
            className="flex flex-col items-center px-2 py-1 min-w-[48px]"
          >
            <span className="text-xs text-gray-400">{h.time}</span>
            <span className="text-xl leading-tight">{h.icon}</span>
            <span className="text-xs text-gray-600">{h.temp}°</span>
          </div>
        ))}
      </div>
    </div>
  )
}
