# Requirements Document

## Introduction

ProjekFlow adalah platform dashboard manajemen proyek yang menyediakan sistem terpadu untuk mengelola data klien, proyek, maintenance, revenue, dan aktivitas dalam satu aplikasi. Sistem ini dirancang untuk freelancer dan agensi yang membutuhkan pengelolaan proyek yang rapi, pemantauan progress yang mudah, dan tracking pendapatan yang akurat.

## Glossary

- **Client**: Entitas pelanggan yang memiliki satu atau lebih proyek
- **Project**: Unit pekerjaan dengan deadline, harga, dan progress tertentu
- **Maintenance**: Kontrak layanan berkelanjutan untuk klien setelah proyek selesai
- **Revenue**: Pendapatan yang diperoleh dari proyek dan maintenance
- **Dashboard**: Halaman utama yang menampilkan ringkasan semua data penting
- **Activity Feed**: Log aktivitas terbaru dalam sistem
- **Stat Cards**: Komponen visual yang menampilkan metrik ringkasan
- **Progress**: Persentase penyelesaian proyek (0-100%)
- **Status**: Kondisi proyek saat ini (Planning, In Progress, Review, Completed, On Hold)

## Requirements

### Requirement 1: Dashboard Stat Cards

**User Story:** As a project manager, I want to see quick summary statistics on the dashboard, so that I can get an instant overview of business performance.

#### Acceptance Criteria

1. WHEN a user opens the dashboard THEN the System SHALL display stat cards showing Total Clients, Total Projects, Active Projects, Completed Projects, Total Revenue, and Active Maintenance counts
2. WHEN project or client data changes THEN the System SHALL update the corresponding stat card values within 5 seconds
3. WHEN a stat card is rendered THEN the System SHALL display the metric label and numeric value in a visually distinct card component

### Requirement 2: Project Status Overview

**User Story:** As a project manager, I want to see visual project status overview, so that I can quickly identify project health and progress.

#### Acceptance Criteria

1. WHEN viewing project status overview THEN the System SHALL display each project with a progress bar showing completion percentage
2. WHEN a project has status THEN the System SHALL display one of the following labels: Planning, In Progress, Review, Completed, or On Hold
3. WHEN a project deadline has passed and status is not Completed THEN the System SHALL mark the project as "At Risk" with visual indicator
4. WHEN a project deadline is within 7 days THEN the System SHALL highlight the project as approaching deadline

### Requirement 3: Deadline Tracker

**User Story:** As a project manager, I want to track upcoming and overdue deadlines, so that I can prioritize work and avoid delays.

#### Acceptance Criteria

1. WHEN viewing deadline tracker THEN the System SHALL display tasks and projects due today in a dedicated section
2. WHEN viewing deadline tracker THEN the System SHALL display deadlines for the current week grouped by date
3. WHEN a project or maintenance has passed its deadline THEN the System SHALL display it in an overdue section with visual warning
4. WHEN displaying deadline items THEN the System SHALL show date, item type, and item name in format "DD MMM — Type Item Name"

### Requirement 4: Revenue Statistics

**User Story:** As a business owner, I want to see revenue statistics, so that I can track financial performance.

#### Acceptance Criteria

1. WHEN viewing revenue section THEN the System SHALL display total revenue from all completed projects
2. WHEN viewing revenue section THEN the System SHALL display revenue for the current month
3. WHEN viewing revenue section THEN the System SHALL identify and display the highest revenue project
4. WHEN calculating revenue THEN the System SHALL sum project prices where status equals Completed

### Requirement 5: Client Overview

**User Story:** As a project manager, I want to see client activity overview, so that I can maintain relationships and identify opportunities.

#### Acceptance Criteria

1. WHEN viewing client overview THEN the System SHALL display the most active clients ranked by number of projects
2. WHEN viewing client overview THEN the System SHALL display clients added in the current month
3. WHEN a client has no projects in the last 90 days THEN the System SHALL flag the client as inactive

### Requirement 6: Maintenance Summary

**User Story:** As a support manager, I want to see maintenance summary, so that I can track ongoing support contracts.

#### Acceptance Criteria

1. WHEN viewing maintenance summary THEN the System SHALL display count of active maintenance contracts
2. WHEN viewing maintenance summary THEN the System SHALL display the nearest scheduled maintenance date
3. WHEN displaying maintenance items THEN the System SHALL show status as one of: open, ongoing, or closed

### Requirement 7: Activity Feed

**User Story:** As a team member, I want to see recent activity log, so that I can stay informed about system changes.

#### Acceptance Criteria

1. WHEN viewing activity feed THEN the System SHALL display the 10 most recent activities in chronological order
2. WHEN an activity is logged THEN the System SHALL record the action type, entity name, user, and timestamp
3. WHEN displaying activity timestamp THEN the System SHALL show relative time format (e.g., "2 minutes ago", "1 hour ago", "Yesterday")
4. WHEN a project, client, or maintenance is created or updated THEN the System SHALL create an activity log entry

### Requirement 8: Quick Actions

**User Story:** As a user, I want quick action buttons on dashboard, so that I can perform common tasks efficiently.

#### Acceptance Criteria

1. WHEN viewing dashboard THEN the System SHALL display quick action buttons for: Add New Project, Add Client, Add Maintenance, and View All Projects
2. WHEN user clicks a quick action button THEN the System SHALL navigate to the corresponding form or page

### Requirement 9: Client Management

**User Story:** As a project manager, I want to manage client data, so that I can maintain accurate client information.

#### Acceptance Criteria

1. WHEN creating a client THEN the System SHALL require name and email fields
2. WHEN creating a client THEN the System SHALL accept optional fields: phone, company, address, and notes
3. WHEN viewing a client THEN the System SHALL display all projects associated with that client
4. WHEN viewing a client THEN the System SHALL display maintenance history for that client
5. WHEN viewing a client THEN the System SHALL calculate and display total revenue from that client
6. WHEN saving client data THEN the System SHALL validate email format before persisting

### Requirement 10: Project Management

**User Story:** As a project manager, I want to manage project data, so that I can track all project details and progress.

#### Acceptance Criteria

1. WHEN creating a project THEN the System SHALL require: name, client selection, price, status, and deadline
2. WHEN creating a project THEN the System SHALL set initial progress to 0 percent
3. WHEN updating project progress THEN the System SHALL accept values between 0 and 100
4. WHEN filtering projects THEN the System SHALL allow filtering by status and client
5. WHEN sorting projects THEN the System SHALL allow sorting by revenue (price) in descending order
6. WHEN marking project as completed THEN the System SHALL set status to Completed and progress to 100

### Requirement 11: Maintenance Management

**User Story:** As a support manager, I want to manage maintenance contracts, so that I can track ongoing support work.

#### Acceptance Criteria

1. WHEN creating maintenance THEN the System SHALL require: client selection, description, status, and schedule date
2. WHEN updating maintenance status THEN the System SHALL allow values: open, ongoing, or closed
3. WHEN viewing maintenance THEN the System SHALL display maintenance history for the selected client
4. WHEN viewing maintenance list THEN the System SHALL show active maintenance contracts first

### Requirement 12: Data Persistence

**User Story:** As a user, I want my data to be saved reliably, so that I do not lose important information.

#### Acceptance Criteria

1. WHEN saving any entity THEN the System SHALL persist data to local storage immediately
2. WHEN loading the application THEN the System SHALL restore all previously saved data from local storage
3. WHEN serializing data for storage THEN the System SHALL encode entities using JSON format
4. WHEN deserializing data from storage THEN the System SHALL parse JSON and reconstruct entity objects with correct types

### Requirement 13: Navigation

**User Story:** As a user, I want clear navigation, so that I can easily access different sections of the application.

#### Acceptance Criteria

1. WHEN viewing any page THEN the System SHALL display a navigation menu with links to: Dashboard, Clients, Projects, Maintenance, Reports, and Settings
2. WHEN user clicks a navigation link THEN the System SHALL navigate to the corresponding page
3. WHEN on a specific page THEN the System SHALL highlight the active navigation item
