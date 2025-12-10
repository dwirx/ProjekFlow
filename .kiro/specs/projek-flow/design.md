# Design Document: ProjekFlow

## Overview

ProjekFlow adalah aplikasi web dashboard manajemen proyek yang dibangun menggunakan React dengan TypeScript. Aplikasi ini menyediakan antarmuka terpadu untuk mengelola klien, proyek, maintenance, dan revenue dengan fokus pada kemudahan penggunaan dan visualisasi data yang informatif.

### Tech Stack
- **Frontend**: React 18+ dengan TypeScript
- **Styling**: Tailwind CSS untuk UI yang modern dan responsif
- **State Management**: React Context + useReducer untuk state global
- **Routing**: React Router v6
- **Storage**: LocalStorage untuk persistensi data
- **Testing**: Vitest + fast-check untuk property-based testing

## Architecture

```mermaid
graph TB
    subgraph "Presentation Layer"
        Pages[Pages]
        Components[UI Components]
    end
    
    subgraph "State Management"
        Context[App Context]
        Reducers[Reducers]
    end
    
    subgraph "Services Layer"
        ClientService[Client Service]
        ProjectService[Project Service]
        MaintenanceService[Maintenance Service]
        ActivityService[Activity Service]
        StatsService[Stats Service]
    end
    
    subgraph "Data Layer"
        Storage[Storage Service]
        LocalStorage[(LocalStorage)]
    end
    
    Pages --> Components
    Components --> Context
    Context --> Reducers
    Reducers --> ClientService
    Reducers --> ProjectService
    Reducers --> MaintenanceService
    Reducers --> ActivityService
    ClientService --> Storage
    ProjectService --> Storage
    MaintenanceService --> Storage
    ActivityService --> Storage
    StatsService --> Context
    Storage --> LocalStorage
```

### Architecture Decisions

1. **Single Page Application (SPA)**: React Router untuk navigasi tanpa reload halaman
2. **Context-based State**: Menghindari prop drilling dengan React Context
3. **Service Layer**: Memisahkan business logic dari UI components
4. **LocalStorage Persistence**: Data disimpan di browser untuk kesederhanaan (tanpa backend)

## Components and Interfaces

### Page Components

```
src/
├── pages/
│   ├── Dashboard.tsx        # Halaman utama dengan semua widget
│   ├── Clients.tsx          # Daftar dan manajemen klien
│   ├── ClientDetail.tsx     # Detail klien dengan relasi
│   ├── Projects.tsx         # Daftar dan manajemen proyek
│   ├── ProjectDetail.tsx    # Detail proyek
│   ├── Maintenance.tsx      # Daftar maintenance
│   └── Settings.tsx         # Pengaturan user
```

### UI Components

```
src/
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx      # Navigasi utama
│   │   ├── Header.tsx       # Header dengan user info
│   │   └── Layout.tsx       # Wrapper layout
│   ├── dashboard/
│   │   ├── StatCard.tsx     # Kartu statistik
│   │   ├── ProjectStatusOverview.tsx
│   │   ├── DeadlineTracker.tsx
│   │   ├── RevenueStats.tsx
│   │   ├── ClientOverview.tsx
│   │   ├── MaintenanceSummary.tsx
│   │   ├── ActivityFeed.tsx
│   │   └── QuickActions.tsx
│   ├── common/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── StatusBadge.tsx
│   │   ├── Modal.tsx
│   │   └── Form/
│   │       ├── Input.tsx
│   │       ├── Select.tsx
│   │       └── TextArea.tsx
│   └── forms/
│       ├── ClientForm.tsx
│       ├── ProjectForm.tsx
│       └── MaintenanceForm.tsx
```

### Service Interfaces

```typescript
// Client Service
interface IClientService {
  getAll(): Client[];
  getById(id: string): Client | undefined;
  create(data: CreateClientDTO): Client;
  update(id: string, data: UpdateClientDTO): Client;
  delete(id: string): void;
  getClientProjects(clientId: string): Project[];
  getClientMaintenance(clientId: string): Maintenance[];
  getClientRevenue(clientId: string): number;
  getMostActiveClients(limit: number): Client[];
  getNewClientsThisMonth(): Client[];
  getInactiveClients(daysSinceLastActivity: number): Client[];
}

// Project Service
interface IProjectService {
  getAll(): Project[];
  getById(id: string): Project | undefined;
  create(data: CreateProjectDTO): Project;
  update(id: string, data: UpdateProjectDTO): Project;
  delete(id: string): void;
  getByStatus(status: ProjectStatus): Project[];
  getByClient(clientId: string): Project[];
  getActiveProjects(): Project[];
  getCompletedProjects(): Project[];
  getAtRiskProjects(): Project[];
  getUpcomingDeadlines(days: number): Project[];
  getOverdueProjects(): Project[];
  markAsCompleted(id: string): Project;
  updateProgress(id: string, progress: number): Project;
  getTotalRevenue(): number;
  getMonthlyRevenue(): number;
  getHighestRevenueProject(): Project | undefined;
}

// Maintenance Service
interface IMaintenanceService {
  getAll(): Maintenance[];
  getById(id: string): Maintenance | undefined;
  create(data: CreateMaintenanceDTO): Maintenance;
  update(id: string, data: UpdateMaintenanceDTO): Maintenance;
  delete(id: string): void;
  getByStatus(status: MaintenanceStatus): Maintenance[];
  getByClient(clientId: string): Maintenance[];
  getActiveMaintenance(): Maintenance[];
  getUpcomingMaintenance(): Maintenance[];
}

// Activity Service
interface IActivityService {
  getAll(): Activity[];
  getRecent(limit: number): Activity[];
  log(action: ActivityAction, entityType: EntityType, entityName: string): void;
}

// Stats Service
interface IStatsService {
  getDashboardStats(): DashboardStats;
}

// Storage Service
interface IStorageService {
  save<T>(key: string, data: T): void;
  load<T>(key: string): T | null;
  remove(key: string): void;
  clear(): void;
}
```

## Data Models

```typescript
// Enums
enum ProjectStatus {
  Planning = 'planning',
  InProgress = 'in_progress',
  Review = 'review',
  Completed = 'completed',
  OnHold = 'on_hold'
}

enum MaintenanceStatus {
  Open = 'open',
  Ongoing = 'ongoing',
  Closed = 'closed'
}

enum ActivityAction {
  Created = 'created',
  Updated = 'updated',
  Deleted = 'deleted',
  StatusChanged = 'status_changed',
  Completed = 'completed'
}

enum EntityType {
  Client = 'client',
  Project = 'project',
  Maintenance = 'maintenance'
}

// Core Entities
interface Client {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  address?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface Project {
  id: string;
  clientId: string;
  name: string;
  price: number;
  status: ProjectStatus;
  deadline: Date;
  progress: number; // 0-100
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface Maintenance {
  id: string;
  clientId: string;
  description: string;
  status: MaintenanceStatus;
  scheduleDate: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface Activity {
  id: string;
  action: ActivityAction;
  entityType: EntityType;
  entityId: string;
  entityName: string;
  userId?: string;
  timestamp: Date;
}

// DTOs
interface CreateClientDTO {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  address?: string;
  notes?: string;
}

interface UpdateClientDTO extends Partial<CreateClientDTO> {}

interface CreateProjectDTO {
  clientId: string;
  name: string;
  price: number;
  status: ProjectStatus;
  deadline: Date;
  notes?: string;
}

interface UpdateProjectDTO extends Partial<Omit<CreateProjectDTO, 'clientId'>> {
  progress?: number;
}

interface CreateMaintenanceDTO {
  clientId: string;
  description: string;
  status: MaintenanceStatus;
  scheduleDate: Date;
  notes?: string;
}

interface UpdateMaintenanceDTO extends Partial<Omit<CreateMaintenanceDTO, 'clientId'>> {}

// Dashboard Stats
interface DashboardStats {
  totalClients: number;
  totalProjects: number;
  activeProjects: number;
  completedProjects: number;
  totalRevenue: number;
  monthlyRevenue: number;
  activeMaintenance: number;
  overdueProjects: number;
  upcomingDeadlines: number;
}

// App State
interface AppState {
  clients: Client[];
  projects: Project[];
  maintenance: Maintenance[];
  activities: Activity[];
}
```



## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Dashboard Stats Calculation

*For any* set of clients, projects, and maintenance records, the dashboard stats should correctly calculate:
- totalClients equals the count of all clients
- totalProjects equals the count of all projects
- activeProjects equals the count of projects with status not equal to Completed
- completedProjects equals the count of projects with status equal to Completed
- totalRevenue equals the sum of prices of completed projects
- activeMaintenance equals the count of maintenance with status open or ongoing

**Validates: Requirements 1.1, 4.1, 4.4, 6.1**

### Property 2: Valid Enum Values

*For any* project status, the value must be one of: Planning, InProgress, Review, Completed, or OnHold. *For any* maintenance status, the value must be one of: open, ongoing, or closed.

**Validates: Requirements 2.2, 6.3, 11.2**

### Property 3: At-Risk Project Detection

*For any* project where the deadline date is before today AND status is not Completed, the isAtRisk function should return true. *For any* project where deadline is today or in the future OR status is Completed, isAtRisk should return false.

**Validates: Requirements 2.3**

### Property 4: Approaching Deadline Detection

*For any* project where the deadline is within 7 days from today (inclusive) and deadline has not passed, the isApproachingDeadline function should return true.

**Validates: Requirements 2.4**

### Property 5: Overdue Detection

*For any* project or maintenance where the deadline/schedule date has passed and is not completed/closed, the isOverdue function should return true.

**Validates: Requirements 3.3**

### Property 6: Deadline Item Formatting

*For any* deadline item (project or maintenance), the formatted string should contain: the date in "DD MMM" format, the item type, and the item name.

**Validates: Requirements 3.4**

### Property 7: Monthly Revenue Calculation

*For any* set of projects, the monthly revenue should equal the sum of prices of projects that are Completed AND have updatedAt within the current month.

**Validates: Requirements 4.2**

### Property 8: Highest Revenue Project

*For any* non-empty set of completed projects, the getHighestRevenueProject function should return the project with the maximum price value.

**Validates: Requirements 4.3**

### Property 9: Client Activity Ranking

*For any* set of clients and projects, getMostActiveClients should return clients sorted by project count in descending order.

**Validates: Requirements 5.1**

### Property 10: New Clients This Month

*For any* set of clients, getNewClientsThisMonth should return only clients where createdAt is within the current month.

**Validates: Requirements 5.2**

### Property 11: Inactive Client Detection

*For any* client that has no projects with createdAt or updatedAt within the last 90 days, isInactiveClient should return true.

**Validates: Requirements 5.3**

### Property 12: Nearest Maintenance Date

*For any* set of maintenance records with future schedule dates, getNearestMaintenance should return the maintenance with the minimum scheduleDate that is >= today.

**Validates: Requirements 6.2**

### Property 13: Activity Feed Ordering

*For any* set of activities, getRecent(n) should return at most n activities sorted by timestamp in descending order (most recent first).

**Validates: Requirements 7.1**

### Property 14: Activity Logging Completeness

*For any* logged activity, the activity record should contain: a non-empty action, a valid entityType, a non-empty entityName, and a valid timestamp.

**Validates: Requirements 7.2**

### Property 15: Relative Time Formatting

*For any* timestamp, the formatRelativeTime function should return a non-empty string. For timestamps less than 60 seconds ago, it should contain "seconds" or "just now". For timestamps less than 60 minutes ago, it should contain "minute".

**Validates: Requirements 7.3**

### Property 16: Required Field Validation

*For any* client creation without name or email, validation should fail. *For any* project creation without name, clientId, price, status, or deadline, validation should fail. *For any* maintenance creation without clientId, description, status, or scheduleDate, validation should fail.

**Validates: Requirements 9.1, 10.1, 11.1**

### Property 17: Email Format Validation

*For any* string that does not match email format (containing @ and domain), the validateEmail function should return false. *For any* valid email format, it should return true.

**Validates: Requirements 9.6**

### Property 18: Client-Project Relationship

*For any* client and set of projects, getClientProjects(clientId) should return exactly the projects where project.clientId equals the given clientId.

**Validates: Requirements 9.3**

### Property 19: Client Revenue Calculation

*For any* client, getClientRevenue(clientId) should equal the sum of prices of completed projects where project.clientId equals the given clientId.

**Validates: Requirements 9.5**

### Property 20: Progress Bounds Validation

*For any* progress value less than 0 or greater than 100, the validateProgress function should return false. *For any* value between 0 and 100 (inclusive), it should return true.

**Validates: Requirements 10.3**

### Property 21: Project Filtering

*For any* filter criteria (status and/or clientId), filterProjects should return only projects that match ALL specified criteria.

**Validates: Requirements 10.4**

### Property 22: Project Sorting by Revenue

*For any* list of projects sorted by revenue descending, each project's price should be greater than or equal to the next project's price.

**Validates: Requirements 10.5**

### Property 23: Mark as Completed Behavior

*For any* project that is marked as completed, the resulting project should have status equal to Completed AND progress equal to 100.

**Validates: Requirements 10.6**

### Property 24: Maintenance Sorting

*For any* list of maintenance sorted by active first, all maintenance with status open or ongoing should appear before any maintenance with status closed.

**Validates: Requirements 11.4**

### Property 25: Data Persistence Round-Trip

*For any* valid entity (Client, Project, Maintenance, Activity), serializing to JSON and then deserializing should produce an object equivalent to the original.

**Validates: Requirements 12.1, 12.2, 12.3, 12.4**

## Error Handling

### Validation Errors

| Error Type | Condition | User Message |
|------------|-----------|--------------|
| RequiredFieldError | Required field is empty or undefined | "Field {fieldName} is required" |
| InvalidEmailError | Email format is invalid | "Please enter a valid email address" |
| InvalidProgressError | Progress value outside 0-100 | "Progress must be between 0 and 100" |
| InvalidStatusError | Status value not in enum | "Invalid status value" |
| EntityNotFoundError | Entity with given ID not found | "{EntityType} not found" |
| DuplicateEmailError | Client email already exists | "A client with this email already exists" |

### Storage Errors

| Error Type | Condition | Recovery Action |
|------------|-----------|-----------------|
| StorageQuotaExceeded | LocalStorage is full | Show warning, suggest data cleanup |
| StorageUnavailable | LocalStorage not accessible | Use in-memory storage, warn user |
| ParseError | Corrupted JSON data | Reset to empty state, log error |

### Error Handling Strategy

```typescript
// Centralized error handling
class AppError extends Error {
  constructor(
    public code: string,
    message: string,
    public field?: string
  ) {
    super(message);
  }
}

// Validation result type
type ValidationResult<T> = 
  | { success: true; data: T }
  | { success: false; errors: AppError[] };

// Service methods return Result types
function createClient(data: CreateClientDTO): ValidationResult<Client> {
  const errors: AppError[] = [];
  
  if (!data.name?.trim()) {
    errors.push(new AppError('REQUIRED_FIELD', 'Name is required', 'name'));
  }
  if (!data.email?.trim()) {
    errors.push(new AppError('REQUIRED_FIELD', 'Email is required', 'email'));
  }
  if (data.email && !isValidEmail(data.email)) {
    errors.push(new AppError('INVALID_EMAIL', 'Invalid email format', 'email'));
  }
  
  if (errors.length > 0) {
    return { success: false, errors };
  }
  
  // Create and return client
  return { success: true, data: newClient };
}
```

## Testing Strategy

### Testing Framework

- **Unit Testing**: Vitest
- **Property-Based Testing**: fast-check
- **Component Testing**: React Testing Library

### Unit Testing Approach

Unit tests will cover:
- Specific examples demonstrating correct behavior
- Edge cases (empty arrays, null values, boundary dates)
- Error conditions and validation failures
- Integration between services

### Property-Based Testing Approach

Property-based tests will verify universal properties using fast-check library. Each property test will:
- Run a minimum of 100 iterations
- Use smart generators that produce valid domain objects
- Be tagged with the correctness property it implements

**Property Test Annotation Format:**
```typescript
// **Feature: projek-flow, Property 1: Dashboard Stats Calculation**
test.prop([...generators])('stats calculation is correct', (...args) => {
  // property assertion
});
```

### Test File Structure

```
src/
├── services/
│   ├── __tests__/
│   │   ├── clientService.test.ts
│   │   ├── clientService.property.test.ts
│   │   ├── projectService.test.ts
│   │   ├── projectService.property.test.ts
│   │   ├── maintenanceService.test.ts
│   │   ├── maintenanceService.property.test.ts
│   │   ├── activityService.test.ts
│   │   ├── statsService.test.ts
│   │   └── storageService.property.test.ts
├── utils/
│   ├── __tests__/
│   │   ├── validators.test.ts
│   │   ├── validators.property.test.ts
│   │   ├── formatters.test.ts
│   │   └── formatters.property.test.ts
```

### Test Generators

```typescript
// Custom generators for domain objects
const clientGenerator = fc.record({
  id: fc.uuid(),
  name: fc.string({ minLength: 1 }),
  email: fc.emailAddress(),
  phone: fc.option(fc.string()),
  company: fc.option(fc.string()),
  createdAt: fc.date(),
  updatedAt: fc.date()
});

const projectStatusGenerator = fc.constantFrom(
  'planning', 'in_progress', 'review', 'completed', 'on_hold'
);

const projectGenerator = fc.record({
  id: fc.uuid(),
  clientId: fc.uuid(),
  name: fc.string({ minLength: 1 }),
  price: fc.nat({ max: 1000000 }),
  status: projectStatusGenerator,
  deadline: fc.date(),
  progress: fc.integer({ min: 0, max: 100 }),
  createdAt: fc.date(),
  updatedAt: fc.date()
});

const maintenanceStatusGenerator = fc.constantFrom('open', 'ongoing', 'closed');

const maintenanceGenerator = fc.record({
  id: fc.uuid(),
  clientId: fc.uuid(),
  description: fc.string({ minLength: 1 }),
  status: maintenanceStatusGenerator,
  scheduleDate: fc.date(),
  createdAt: fc.date(),
  updatedAt: fc.date()
});
```
