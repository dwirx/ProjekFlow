import type { Client, Project, Maintenance, DashboardStats } from '../types'
import { ProjectStatus, MaintenanceStatus } from '../types'
import { isPastDate, isWithinDays, isCurrentMonth } from '../utils/dateHelpers'

export function createStatsService(
  clients: Client[],
  projects: Project[],
  maintenance: Maintenance[]
) {
  return {
    getDashboardStats(): DashboardStats {
      const completedProjects = projects.filter(p => p.status === ProjectStatus.Completed)
      const activeProjects = projects.filter(p => p.status !== ProjectStatus.Completed)
      const activeMaintenance = maintenance.filter(m => 
        m.status === MaintenanceStatus.Open || 
        m.status === MaintenanceStatus.Ongoing
      )
      const overdueProjects = projects.filter(p => 
        isPastDate(p.deadline) && p.status !== ProjectStatus.Completed
      )
      const upcomingDeadlines = projects.filter(p => 
        isWithinDays(p.deadline, 7) && 
        p.status !== ProjectStatus.Completed
      )

      const totalRevenue = completedProjects.reduce((sum, p) => sum + p.price, 0)
      const monthlyRevenue = completedProjects
        .filter(p => isCurrentMonth(p.updatedAt))
        .reduce((sum, p) => sum + p.price, 0)

      return {
        totalClients: clients.length,
        totalProjects: projects.length,
        activeProjects: activeProjects.length,
        completedProjects: completedProjects.length,
        totalRevenue,
        monthlyRevenue,
        activeMaintenance: activeMaintenance.length,
        overdueProjects: overdueProjects.length,
        upcomingDeadlines: upcomingDeadlines.length,
      }
    },
  }
}
