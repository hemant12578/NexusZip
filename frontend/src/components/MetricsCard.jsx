import React, { useEffect, useState } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

function useCounter(end, duration = 1000) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTimestamp = null
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp
      const progress = Math.min((timestamp - startTimestamp) / duration, 1)
      setCount(Math.floor(progress * end))
      if (progress < 1) {
        window.requestAnimationFrame(step)
      } else {
        setCount(end)
      }
    }
    window.requestAnimationFrame(step)
  }, [end, duration])

  return count
}

export default function MetricsCard({ title, value, subtitle, icon: IconComponent, trend, isNumeric = false, numericValue = 0 }) {
  const animatedValue = useCounter(numericValue)
  const displayValue = isNumeric ? animatedValue : value

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 relative overflow-hidden group hover:border-blue-200 transition-colors">
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-600 to-indigo-600 opacity-80"></div>
      <div className="flex items-center justify-between mb-4">
        <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
          {IconComponent && <IconComponent className="w-5 h-5" />}
        </div>
        {trend === 'up' && <span className="text-emerald-600 text-xs font-bold flex items-center gap-0.5"><TrendingUp className="w-3.5 h-3.5" /> +</span>}
        {trend === 'down' && <span className="text-rose-600 text-xs font-bold flex items-center gap-0.5"><TrendingDown className="w-3.5 h-3.5" /> -</span>}
      </div>
      <div>
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">{title}</h3>
        <div className="text-3xl font-black text-gray-900 metric-glow mb-1 tracking-tight">
          {isNumeric && typeof value === 'string' ? value.replace(numericValue.toString(), displayValue.toString()) : displayValue}
        </div>
        {subtitle && <p className="text-xs text-gray-400 font-medium">{subtitle}</p>}
      </div>
    </div>
  )
}
