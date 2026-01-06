interface StatCardProps {
  label: string
  value: string | number
  icon?: string
  trend?: 'up' | 'down' | 'neutral'
  trendValue?: string
  className?: string
}

export default function StatCard({ 
  label, 
  value, 
  icon, 
  trend, 
  trendValue,
  className = '' 
}: StatCardProps) {
  const trendColors = {
    up: 'text-green-600 bg-green-50',
    down: 'text-red-600 bg-red-50',
    neutral: 'text-gray-600 bg-gray-50',
  }

  return (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-100 p-4 md:p-6 ${className}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-xs md:text-sm text-gray-500 mb-1 truncate">{label}</p>
          <p className="text-lg md:text-2xl font-bold text-gray-900 truncate">{value}</p>
          {trend && trendValue && (
            <span className={`inline-flex items-center text-xs px-2 py-1 rounded-full mt-2 ${trendColors[trend]}`}>
              {trend === 'up' && '↑'}
              {trend === 'down' && '↓'}
              {trendValue}
            </span>
          )}
        </div>
        {icon && (
          <span className="text-xl md:text-2xl flex-shrink-0 ml-2">{icon}</span>
        )}
      </div>
    </div>
  )
}
