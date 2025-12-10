import type { Project, CreateProjectDTO, UpdateProjectDTO } from '../types'
import { ProjectStatus } from '../types'
import { validateProject, validateProgress } from '../utils/validators'
import { isPastDate, isWithinDays, isCurrentMonth } from '../utils/dateHelpers'

export function createProjectService(projects: Project[]) {
  return {
    getAll(): Project[] {
      return projects
    },

    getById(id: string): Project | undefined {
      return projects.find(p => p.id === id)
    },

    create(data: CreateProjectDTO): { success: true; project: Project } | { success: false; errors: { field: string; message: string }[] } {
      const validation = validateProject(data)
      if (!validation.success) {
        return { success: false, errors: validation.errors }
      }

      const now = new Date()
      const project: Project = {
        id: crypto.randomUUID(),
        clientId: data.clientId,
        name: data.name.trim(),
        price: data.price,
        status: data.status,
        deadline: data.deadline,
        progress: 0,
        notes: data.notes?.trim(),
        createdAt: now,
        updatedAt: now,
      }

      return { success: true, project }
    },

    update(id: string, data: UpdateProjectDTO): Project | undefined {
      const existing = projects.find(p => p.id === id)
      if (!existing) return undefined

      if (data.progress !== undefined && !validateProgress(data.progress)) {
        return undefined
      }

      return {
        ...existing,
        ...data,
        name: data.name?.trim() ?? existing.name,
        updatedAt: new Date(),
      }
    },

    getByStatus(status: ProjectStatus): Project[] {
      return projects.filter(p => p.status === status)
    },

    getByClient(clientId: string): Project[] {
      return projects.filter(p => p.clientId === clientId)
    },

    getActiveProjects(): Project[] {
      return projects.filter(p => p.status !== ProjectStatus.Completed)
    },

    getCompletedProjects(): Project[] {
      return projects.filter(p => p.status === ProjectStatus.Completed)
    },

    isAtRisk(project: Project): boolean {
      return isPastDate(project.deadline) && project.status !== ProjectStatus.Completed
    },

    isApproachingDeadline(project: Project): boolean {
      return isWithinDays(project.deadline, 7) && !isPastDate(project.deadline)
    },

    isOverdue(project: Project): boolean {
      return isPastDate(project.deadline) && project.status !== ProjectStatus.Completed
    },

    getAtRiskProjects(): Project[] {
      return projects.filter(p => this.isAtRisk(p))
    },

    getUpcomingDeadlines(days: number): Project[] {
      return projects.filter(p => 
        isWithinDays(p.deadline, days) && 
        p.status !== ProjectStatus.Completed
      )
    },

    getOverdueProjects(): Project[] {
      return projects.filter(p => this.isOverdue(p))
    },

    markAsCompleted(project: Project): Project {
      return {
        ...project,
        status: ProjectStatus.Completed,
        progress: 100,
        updatedAt: new Date(),
      }
    },

    updateProgress(project: Project, progress: number): Project | undefined {
      if (!validateProgress(progress)) return undefined
      return {
        ...project,
        progress,
        updatedAt: new Date(),
      }
    },

    filterProjects(
      status?: ProjectStatus,
      clientId?: string
    ): Project[] {
      return projects.filter(p => {
        if (status && p.status !== status) return false
        if (clientId && p.clientId !== clientId) return false
        return true
      })
    },

    sortByRevenue(projectList: Project[]): Project[] {
      return [...projectList].sort((a, b) => b.price - a.price)
    },

    getTotalRevenue(): number {
      return projects
        .filter(p => p.status === ProjectStatus.Completed)
        .reduce((sum, p) => sum + p.price, 0)
    },

    getMonthlyRevenue(): number {
      return projects
        .filter(p => 
          p.status === ProjectStatus.Completed && 
          isCurrentMonth(p.updatedAt)
        )
        .reduce((sum, p) => sum + p.price, 0)
    },

    getHighestRevenueProject(): Project | undefined {
      const completed = projects.filter(p => p.status === ProjectStatus.Completed)
      if (completed.length === 0) return undefined
      return completed.reduce((max, p) => p.price > max.price ? p : max)
    },
  }
}
