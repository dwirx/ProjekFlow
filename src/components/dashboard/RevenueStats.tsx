import { useProjects } from '../../hooks/useServices'
import Card from '../common/Card'
import { formatCurrency } from '../../utils/formatters'

export default function RevenueStats() {
  const { getTotalRevenue, getMonthlyRevenue, getHighestRevenueProject } = useProjects()

  const totalRevenue = getTotalRevenue()
  const monthlyRevenue = getMonthlyRevenue()
  const highestProject = getHighestRevenueProject()

  return (
    <Card title="Revenue Statistics">
      <div className="space-y-4">
        <div className="flex justify-between items-center py-3 border-b border-gray-100">
          <span className="text-gray-600">Total Revenue</span>
          <span className="text-xl font-bold text-gray-900">{formatCurrency(totalRevenue)}</span>
        </div>
        <div className="flex justify-between items-center py-3 border-b border-gray-100">
          <span className="text-gray-600">This Month</span>
          <span className="text-lg font-semibold text-green-600">{formatCurrency(monthlyRevenue)}</span>
        </div>
        {highestProject && (
          <div className="py-3">
            <span className="text-gray-600 block mb-1">Highest Revenue Project</span>
            <div className="flex justify-between items-center">
              <span className="font-medium text-gray-900">{highestProject.name}</span>
              <span className="text-primary-600 font-semibold">{formatCurrency(highestProject.price)}</span>
            </div>
          </div>
        )}
        {!highestProject && totalRevenue === 0 && (
          <p className="text-gray-500 text-center py-2">No completed projects yet</p>
        )}
      </div>
    </Card>
  )
}
