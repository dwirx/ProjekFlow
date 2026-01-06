import { useProjects } from '../../hooks/useServices'
import Card from '../common/Card'
import { formatCurrency } from '../../utils/formatters'

export default function RevenueStats() {
  const { getTotalRevenue, getMonthlyRevenue, getHighestRevenueProject } = useProjects()

  const totalRevenue = getTotalRevenue()
  const monthlyRevenue = getMonthlyRevenue()
  const highestProject = getHighestRevenueProject()

  return (
    <Card title="Statistik Revenue">
      <div className="space-y-4">
        <div className="flex justify-between items-center py-3 border-b border-gray-100">
          <span className="text-gray-600 text-sm md:text-base">Total Revenue</span>
          <span className="text-lg md:text-xl font-bold text-gray-900">{formatCurrency(totalRevenue)}</span>
        </div>
        <div className="flex justify-between items-center py-3 border-b border-gray-100">
          <span className="text-gray-600 text-sm md:text-base">Bulan Ini</span>
          <span className="text-base md:text-lg font-semibold text-green-600">{formatCurrency(monthlyRevenue)}</span>
        </div>
        {highestProject && (
          <div className="py-3">
            <span className="text-gray-600 block mb-1 text-sm md:text-base">Proyek Tertinggi</span>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
              <span className="font-medium text-gray-900 truncate">{highestProject.name}</span>
              <span className="text-primary-600 font-semibold">{formatCurrency(highestProject.price)}</span>
            </div>
          </div>
        )}
        {!highestProject && totalRevenue === 0 && (
          <p className="text-gray-500 text-center py-2 text-sm">Belum ada proyek selesai</p>
        )}
      </div>
    </Card>
  )
}
