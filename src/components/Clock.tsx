import { useState, useEffect } from 'react'
import { Clock as ClockIcon } from 'lucide-react'

export default function Clock() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  const hours = time.getHours().toString().padStart(2, '0')
  const minutes = time.getMinutes().toString().padStart(2, '0')
  const seconds = time.getSeconds().toString().padStart(2, '0')

  return (
    <div className="absolute top-8 right-8 z-20 flex items-center gap-3">
      <ClockIcon className="w-5 h-5 text-stardust/40" />
      <span className="font-outfit text-2xl font-light tracking-wider text-stardust/70">
        {hours}:{minutes}:{seconds}
      </span>
    </div>
  )
}
