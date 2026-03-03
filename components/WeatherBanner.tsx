export default function WeatherBanner() {
  const hours = [
    { time: 'Now', icon: '🌤️', temp: 54, color: 'text-orange-400' },
    { time: '1 PM', icon: '☀️', temp: 56, color: 'text-orange-400' },
    { time: '2 PM', icon: '☀️', temp: 57, color: 'text-orange-400' },
    { time: '3 PM', icon: '🌤️', temp: 55, color: 'text-orange-400' },
    { time: '4 PM', icon: '🌥️', temp: 52, color: 'text-gray-400' },
    { time: '5 PM', icon: '🌥️', temp: 49, color: 'text-gray-400' },
    { time: '6 PM', icon: '🌦️', temp: 46, color: 'text-blue-400' },
    { time: '7 PM', icon: '🌧️', temp: 44, color: 'text-blue-400' },
  ]

  return (
    <div className="bg-white border-b">
      <div className="flex justify-between items-center px-4 pt-2 pb-1">
        <span className="text-xs font-bold text-gray-900 tracking-wide">JOLIET, IL</span>
        <span className="text-xs text-gray-500">54°F Partly Cloudy</span>
      </div>
      <div className="flex overflow-x-auto no-scrollbar px-3 pb-2 gap-4">
        {hours.map((h) => (
          <div key={h.time} className="flex flex-col items-center min-w-[40px]">
            <span className="text-[11px] text-gray-400 mb-0.5">{h.time}</span>
            <span className="text-xl leading-none mb-0.5">{h.icon}</span>
            <span className="text-xs font-bold text-gray-800">{h.temp}°</span>
          </div>
        ))}
      </div>
    </div>
  )
}
