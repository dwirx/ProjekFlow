import type { Client, CreateClientDTO, UpdateClientDTO, Project, Maintenance } from '../types'
import { ProjectStatus } from '../types'
import { validateClient } from '../utils/validators'
import { isCurrentMonth, daysAgo } from '../utils/dateHelpers'

export function createClientService(
  clients: Client[],
  projects: Project[],
  maintenance: Maintenance[]
) {
  return {
    getAll(): Client[] {
      return clients
    },

    getById(id: string): Client | undefined {
      return clients.find(c => c.id === id)
    },

    create(data: CreateClientDTO): { success: true; client: Client } | { success: false; errors: { field: string; message: string }[] } {
      const validation = validateClient(data)
      if (!validation.success) {
        return { success: false, errors: validation.errors }
      }

      const now = new Date()
      const client: Client = {
        id: crypto.randomUUID(),
        name: data.name.trim(),
        email: data.email.trim(),
        phone: data.phone?.trim(),
        company: data.company?.trim(),
        address: data.address?.trim(),
        notes: data.notes?.trim(),
        createdAt: now,
        updatedAt: now,
      }

      return { success: true, client }
    },

    update(id: string, data: UpdateClientDTO): Client | undefined {
      const existing = clients.find(c => c.id === id)
      if (!existing) return undefined

      return {
        ...existing,
        ...data,
        name: data.name?.trim() ?? existing.name,
        email: data.email?.trim() ?? existing.email,
        updatedAt: new Date(),
      }
    },

    getClientProjects(clientId: string): Project[] {
      return projects.filter(p => p.clientId === clientId)
    },

    getClientMaintenance(clientId: string): Maintenance[] {
      return maintenance.filter(m => m.clientId === clientId)
    },

    getClientRevenue(clientId: string): number {
      return projects
        .filter(p => p.clientId === clientId && p.status === ProjectStatus.Completed)
        .reduce((sum, p) => sum + p.price, 0)
    },

    getMostActiveClients(limit: number): Array<Client & { projectCount: number }> {
      const clientProjectCounts = clients.map(client => ({
        ...client,
        projectCount: projects.filter(p => p.clientId === client.id).length,
      }))

      return clientProjectCounts
        .sort((a, b) => b.projectCount - a.projectCount)
        .slice(0, limit)
    },

    getNewClientsThisMonth(): Client[] {
      return clients.filter(c => isCurrentMonth(c.createdAt))
    },

    getInactiveClients(daysSinceLastActivity: number = 90): Client[] {
      return clients.filter(client => {
        const clientProjects = projects.filter(p => p.clientId === client.id)
        if (clientProjects.length === 0) {
          return daysAgo(client.createdAt) > daysSinceLastActivity
        }

        const lastActivity = clientProjects.reduce((latest, p) => {
          const projectDate = p.updatedAt > p.createdAt ? p.updatedAt : p.createdAt
          return projectDate > latest ? projectDate : latest
        }, new Date(0))

        return daysAgo(lastActivity) > daysSinceLastActivity
      })
    },
  }
}
