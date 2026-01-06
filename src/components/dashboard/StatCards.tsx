import StatCard from '../common/StatCard'
import { useStats } from '../../hooks/useServices'
import { formatCurrency } from '../../utils/formatters'

export default function StatCards() {
  const stats = useStats()
  const dashboardStats = stats.getDashboardStats()

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
      <StatCard 
        label="Total Klien" 
        value={dashboardStats.totalClients}
        icon="👥"
      />
      <StatCard 
        label="Total Proyek" 
        value={dashboardStats.totalProjects}
        icon="📁"
      />
      <StatCard 
        label="Proyek Aktif" 
        value={dashboardStats.activeProjects}
        icon="🚀"
      />
      <StatCard 
        label="Selesai" 
        value={dashboardStats.completedProjects}
        icon="✅"
      />
      <StatCard 
        label="Total Revenue" 
        value={formatCurrency(dashboardStats.totalRevenue)}
        icon="💰"
      />
      <StatCard 
        label="Revenue Bulan Ini" 
        value={formatCurrency(dashboardStats.monthlyRevenue)}
        icon="📈"
      />
      <StatCard 
        label="Maintenance Aktif" 
        value={dashboardStats.activeMaintenance}
        icon="🔧"
      />
      <StatCard 
        label="Proyek Terlambat" 
        value={dashboardStats.overdueProjects}
        icon="⚠️"
      />
    </div>
  )
}
