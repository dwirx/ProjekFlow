import StatCard from '../common/StatCard'
import { useStats } from '../../hooks/useServices'
import { formatCurrency } from '../../utils/formatters'

export default function StatCards() {
  const stats = useStats()
  const dashboardStats = stats.getDashboardStats()

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard 
        label="Total Clients" 
        value={dashboardStats.totalClients}
        icon="👥"
      />
      <StatCard 
        label="Total Projects" 
        value={dashboardStats.totalProjects}
        icon="📁"
      />
      <StatCard 
        label="Active Projects" 
        value={dashboardStats.activeProjects}
        icon="🚀"
      />
      <StatCard 
        label="Completed" 
        value={dashboardStats.completedProjects}
        icon="✅"
      />
      <StatCard 
        label="Total Revenue" 
        value={formatCurrency(dashboardStats.totalRevenue)}
        icon="💰"
      />
      <StatCard 
        label="Monthly Revenue" 
        value={formatCurrency(dashboardStats.monthlyRevenue)}
        icon="📈"
      />
      <StatCard 
        label="Active Maintenance" 
        value={dashboardStats.activeMaintenance}
        icon="🔧"
      />
      <StatCard 
        label="Overdue Projects" 
        value={dashboardStats.overdueProjects}
        icon="⚠️"
      />
    </div>
  )
}
