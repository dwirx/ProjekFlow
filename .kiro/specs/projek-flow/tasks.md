# Implementation Plan

## Phase 1: Project Setup & Core Infrastructure

- [x] 1. Initialize React project with TypeScript and configure tooling




  - [ ] 1.1 Create React project with Vite and TypeScript template
    - Initialize project with `npm create vite@latest projek-flow -- --template react-ts`


    - Configure TypeScript strict mode
    - _Requirements: 12.1, 12.2_
  - [x] 1.2 Install and configure dependencies


    - Install Tailwind CSS, React Router, Vitest, fast-check
    - Configure Tailwind with custom theme colors
    - Set up Vitest configuration




    - _Requirements: 12.1_
  - [ ] 1.3 Create project folder structure
    - Create directories: components, pages, services, utils, types, context
    - _Requirements: 13.1_

## Phase 2: Type Definitions & Data Models


- [ ] 2. Define TypeScript types and interfaces
  - [ ] 2.1 Create enum types for status values
    - Define ProjectStatus enum (Planning, InProgress, Review, Completed, OnHold)
    - Define MaintenanceStatus enum (open, ongoing, closed)
    - Define ActivityAction and EntityType enums



    - _Requirements: 2.2, 6.3, 11.2_
  - [ ]* 2.2 Write property test for enum validation
    - **Property 2: Valid Enum Values**
    - **Validates: Requirements 2.2, 6.3, 11.2**
  - [x] 2.3 Create entity interfaces

    - Define Client, Project, Maintenance, Activity interfaces
    - Define DTO interfaces for create/update operations
    - Define DashboardStats interface
    - _Requirements: 9.1, 10.1, 11.1_


## Phase 3: Utility Functions & Validators

- [ ] 3. Implement validation utilities
  - [ ] 3.1 Create email validator function
    - Implement validateEmail with regex pattern
    - _Requirements: 9.6_

  - [x]* 3.2 Write property test for email validation


    - **Property 17: Email Format Validation**
    - **Validates: Requirements 9.6**

  - [ ] 3.3 Create progress validator function
    - Implement validateProgress for 0-100 range
    - _Requirements: 10.3_
  - [ ]* 3.4 Write property test for progress validation
    - **Property 20: Progress Bounds Validation**
    - **Validates: Requirements 10.3**

  - [ ] 3.5 Create entity validators
    - Implement validateClient, validateProject, validateMaintenance
    - Return ValidationResult with errors array
    - _Requirements: 9.1, 10.1, 11.1_
  - [ ]* 3.6 Write property test for required field validation
    - **Property 16: Required Field Validation**
    - **Validates: Requirements 9.1, 10.1, 11.1**




- [ ] 4. Implement date and formatting utilities
  - [ ] 4.1 Create date helper functions
    - Implement isToday, isWithinDays, isPastDate, isCurrentMonth
    - _Requirements: 2.3, 2.4, 3.1, 3.2, 3.3_
  - [ ] 4.2 Create relative time formatter
    - Implement formatRelativeTime (e.g., "2 minutes ago")
    - _Requirements: 7.3_
  - [x]* 4.3 Write property test for relative time formatting

    - **Property 15: Relative Time Formatting**


    - **Validates: Requirements 7.3**
  - [x] 4.4 Create deadline item formatter

    - Implement formatDeadlineItem for "DD MMM — Type Name" format
    - _Requirements: 3.4_
  - [ ]* 4.5 Write property test for deadline formatting
    - **Property 6: Deadline Item Formatting**
    - **Validates: Requirements 3.4**


- [ ] 5. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Phase 4: Storage Service


- [ ] 6. Implement storage service
  - [ ] 6.1 Create storage service with localStorage
    - Implement save, load, remove, clear methods
    - Handle JSON serialization/deserialization
    - _Requirements: 12.1, 12.2, 12.3, 12.4_
  - [x]* 6.2 Write property test for data persistence round-trip

    - **Property 25: Data Persistence Round-Trip**

    - **Validates: Requirements 12.1, 12.2, 12.3, 12.4**

## Phase 5: Core Services


- [ ] 7. Implement Client Service
  - [ ] 7.1 Create client service with CRUD operations
    - Implement getAll, getById, create, update, delete
    - Integrate with storage service
    - _Requirements: 9.1, 9.2_
  - [ ] 7.2 Implement client relationship methods
    - Implement getClientProjects, getClientMaintenance

    - _Requirements: 9.3, 9.4_
  - [ ]* 7.3 Write property test for client-project relationship
    - **Property 18: Client-Project Relationship**
    - **Validates: Requirements 9.3**
  - [ ] 7.4 Implement client revenue calculation
    - Implement getClientRevenue method

    - _Requirements: 9.5_
  - [ ]* 7.5 Write property test for client revenue calculation
    - **Property 19: Client Revenue Calculation**
    - **Validates: Requirements 9.5**
  - [x] 7.6 Implement client analytics methods

    - Implement getMostActiveClients, getNewClientsThisMonth, getInactiveClients
    - _Requirements: 5.1, 5.2, 5.3_
  - [ ]* 7.7 Write property tests for client analytics
    - **Property 9: Client Activity Ranking**
    - **Property 10: New Clients This Month**
    - **Property 11: Inactive Client Detection**
    - **Validates: Requirements 5.1, 5.2, 5.3**

- [x] 8. Implement Project Service

  - [x] 8.1 Create project service with CRUD operations

    - Implement getAll, getById, create, update, delete
    - Set initial progress to 0 on create

    - _Requirements: 10.1, 10.2_
  - [ ] 8.2 Implement project status methods
    - Implement isAtRisk, isApproachingDeadline, isOverdue
    - _Requirements: 2.3, 2.4, 3.3_
  - [ ]* 8.3 Write property tests for project status detection
    - **Property 3: At-Risk Project Detection**
    - **Property 4: Approaching Deadline Detection**

    - **Property 5: Overdue Detection**
    - **Validates: Requirements 2.3, 2.4, 3.3**

  - [ ] 8.4 Implement project filtering and sorting
    - Implement filterProjects by status and client
    - Implement sortByRevenue descending
    - _Requirements: 10.4, 10.5_
  - [ ]* 8.5 Write property tests for filtering and sorting
    - **Property 21: Project Filtering**

    - **Property 22: Project Sorting by Revenue**
    - **Validates: Requirements 10.4, 10.5**
  - [x] 8.6 Implement markAsCompleted method

    - Set status to Completed and progress to 100
    - _Requirements: 10.6_
  - [ ]* 8.7 Write property test for mark as completed
    - **Property 23: Mark as Completed Behavior**
    - **Validates: Requirements 10.6**
  - [ ] 8.8 Implement revenue calculation methods
    - Implement getTotalRevenue, getMonthlyRevenue, getHighestRevenueProject
    - _Requirements: 4.1, 4.2, 4.3_



  - [ ]* 8.9 Write property tests for revenue calculations
    - **Property 7: Monthly Revenue Calculation**
    - **Property 8: Highest Revenue Project**

    - **Validates: Requirements 4.2, 4.3**

- [x] 9. Checkpoint - Ensure all tests pass

  - Ensure all tests pass, ask the user if questions arise.

- [ ] 10. Implement Maintenance Service
  - [ ] 10.1 Create maintenance service with CRUD operations
    - Implement getAll, getById, create, update, delete



    - _Requirements: 11.1, 11.2_
  - [ ] 10.2 Implement maintenance query methods
    - Implement getActiveMaintenance, getNearestMaintenance

    - Implement sortActiveFirst
    - _Requirements: 6.1, 6.2, 11.4_



  - [ ]* 10.3 Write property tests for maintenance
    - **Property 12: Nearest Maintenance Date**

    - **Property 24: Maintenance Sorting**
    - **Validates: Requirements 6.2, 11.4**


- [x] 11. Implement Activity Service

  - [ ] 11.1 Create activity service
    - Implement log method for creating activity entries

    - Implement getRecent with limit parameter
    - _Requirements: 7.1, 7.2, 7.4_

  - [ ]* 11.2 Write property tests for activity service
    - **Property 13: Activity Feed Ordering**

    - **Property 14: Activity Logging Completeness**
    - **Validates: Requirements 7.1, 7.2**

- [ ] 12. Implement Stats Service
  - [ ] 12.1 Create stats service for dashboard
    - Implement getDashboardStats aggregating all metrics
    - _Requirements: 1.1_



  - [ ]* 12.2 Write property test for dashboard stats
    - **Property 1: Dashboard Stats Calculation**

    - **Validates: Requirements 1.1, 4.1, 4.4, 6.1**

- [x] 13. Checkpoint - Ensure all tests pass

  - Ensure all tests pass, ask the user if questions arise.

## Phase 6: State Management


- [x] 14. Implement React Context and Reducers

  - [ ] 14.1 Create AppContext with initial state
    - Define AppState type with clients, projects, maintenance, activities

    - Create context provider component
    - _Requirements: 12.2_

  - [ ] 14.2 Create reducers for state management
    - Implement client, project, maintenance, activity reducers

    - Handle CRUD actions for each entity type
    - _Requirements: 7.4_



  - [ ] 14.3 Create custom hooks for services
    - Implement useClients, useProjects, useMaintenance, useActivities, useStats
    - Wire hooks to context and services
    - _Requirements: 1.1_




## Phase 7: UI Components


- [ ] 15. Create layout components
  - [ ] 15.1 Create Sidebar navigation component
    - Implement navigation links for all pages

    - Highlight active navigation item
    - _Requirements: 13.1, 13.2, 13.3_

  - [x] 15.2 Create Layout wrapper component

    - Combine Sidebar with main content area
    - _Requirements: 13.1_


- [ ] 16. Create common UI components
  - [ ] 16.1 Create Card component
    - Reusable card with title, content, and optional actions
    - _Requirements: 1.3_

  - [ ] 16.2 Create StatCard component
    - Display metric label and value
    - _Requirements: 1.1, 1.3_

  - [x] 16.3 Create ProgressBar component

    - Visual progress indicator 0-100%
    - _Requirements: 2.1_
  - [x] 16.4 Create StatusBadge component

    - Display status with appropriate colors
    - _Requirements: 2.2_
  - [ ] 16.5 Create Button component
    - Primary, secondary, and danger variants
    - _Requirements: 8.1_
  - [ ] 16.6 Create Modal component
    - Reusable modal for forms and confirmations
    - _Requirements: 8.2_

  - [x] 16.7 Create form input components

    - Input, Select, TextArea with validation states
    - _Requirements: 9.1, 10.1, 11.1_


- [ ] 17. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.



## Phase 8: Dashboard Page

- [ ] 18. Create dashboard widgets
  - [x] 18.1 Create StatCards section

    - Display all 6 stat cards in grid layout

    - _Requirements: 1.1_
  - [x] 18.2 Create ProjectStatusOverview component




    - Display projects with progress bars and status badges
    - Highlight at-risk and approaching deadline projects
    - _Requirements: 2.1, 2.2, 2.3, 2.4_
  - [ ] 18.3 Create DeadlineTracker component
    - Display due today, this week, and overdue sections
    - Format items with date and name
    - _Requirements: 3.1, 3.2, 3.3, 3.4_
  - [ ] 18.4 Create RevenueStats component
    - Display total, monthly, and highest revenue
    - _Requirements: 4.1, 4.2, 4.3_
  - [ ] 18.5 Create ClientOverview component
    - Display most active, new, and inactive clients
    - _Requirements: 5.1, 5.2, 5.3_
  - [ ] 18.6 Create MaintenanceSummary component
    - Display active count and nearest schedule
    - _Requirements: 6.1, 6.2, 6.3_
  - [ ] 18.7 Create ActivityFeed component
    - Display recent activities with relative timestamps
    - _Requirements: 7.1, 7.3_
  - [ ] 18.8 Create QuickActions component
    - Display action buttons for common tasks
    - _Requirements: 8.1, 8.2_

- [ ] 19. Assemble Dashboard page
  - [ ] 19.1 Create Dashboard page component
    - Arrange all widgets in responsive grid layout
    - Connect to stats and data hooks
    - _Requirements: 1.1_

## Phase 9: Entity Management Pages

- [ ] 20. Create Client pages
  - [ ] 20.1 Create ClientForm component
    - Form with all client fields and validation
    - _Requirements: 9.1, 9.2, 9.6_
  - [ ] 20.2 Create Clients list page
    - Display all clients in table/card view
    - Add/Edit/Delete functionality
    - _Requirements: 9.1_
  - [ ] 20.3 Create ClientDetail page
    - Display client info, projects, maintenance, and revenue
    - _Requirements: 9.3, 9.4, 9.5_

- [ ] 21. Create Project pages
  - [ ] 21.1 Create ProjectForm component
    - Form with all project fields and validation
    - Client selection dropdown
    - _Requirements: 10.1, 10.2_
  - [ ] 21.2 Create Projects list page
    - Display all projects with status and progress
    - Filter by status and client
    - Sort by revenue
    - _Requirements: 10.4, 10.5_
  - [ ] 21.3 Create ProjectDetail page
    - Display project info with progress update
    - Mark as completed action
    - _Requirements: 10.3, 10.6_

- [ ] 22. Create Maintenance pages
  - [ ] 22.1 Create MaintenanceForm component
    - Form with all maintenance fields and validation
    - Client selection dropdown
    - _Requirements: 11.1, 11.2_
  - [ ] 22.2 Create Maintenance list page
    - Display all maintenance sorted by active first
    - Filter by status
    - _Requirements: 11.3, 11.4_

- [ ] 23. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Phase 10: Routing & Integration

- [ ] 24. Set up React Router
  - [ ] 24.1 Configure routes for all pages
    - Set up routes: /, /clients, /clients/:id, /projects, /projects/:id, /maintenance, /settings
    - _Requirements: 13.1, 13.2_
  - [ ] 24.2 Integrate navigation with router
    - Connect Sidebar links to routes
    - Implement active state highlighting
    - _Requirements: 13.2, 13.3_

- [ ] 25. Wire up quick actions
  - [ ] 25.1 Connect quick action buttons to navigation
    - Navigate to forms/pages on button click
    - _Requirements: 8.1, 8.2_

## Phase 11: Final Integration & Polish

- [ ] 26. Integrate activity logging
  - [ ] 26.1 Add activity logging to all CRUD operations
    - Log create, update, delete, status change events
    - _Requirements: 7.4_

- [ ] 27. Final testing and polish
  - [ ] 27.1 Test complete user workflows
    - Add client → Add project → Update progress → Complete project
    - Verify dashboard updates correctly
    - _Requirements: All_

- [ ] 28. Final Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.
