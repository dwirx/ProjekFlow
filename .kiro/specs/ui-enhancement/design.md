# Design Document: UI Enhancement

## Overview

Dokumen ini menjelaskan desain teknis untuk peningkatan UI/UX pada aplikasi ProjekFlow. Fokus utama adalah menambahkan fitur edit harga proyek secara inline, meningkatkan responsivitas untuk perangkat mobile, dan memperbaiki komponen UI agar lebih modern dan interaktif.

## Architecture

### Component Architecture

```
src/
├── components/
│   ├── common/
│   │   ├── Card.tsx              # Enhanced dengan hover effects
│   │   ├── Button.tsx            # Enhanced dengan loading state
│   │   ├── Input.tsx             # Enhanced dengan focus states
│   │   ├── Toast.tsx             # NEW: Toast notification component
│   │   ├── Skeleton.tsx          # NEW: Loading skeleton component
│   │   ├── EmptyState.tsx        # NEW: Empty state component
│   │   └── InlineEdit.tsx        # NEW: Inline edit component
│   ├── layout/
│   │   ├── Layout.tsx            # Enhanced responsive layout
│   │   ├── Sidebar.tsx           # Enhanced dengan animasi
│   │   ├── Header.tsx            # Enhanced mobile header
│   │   └── BottomNav.tsx         # NEW: Mobile bottom navigation
│   └── ...
├── context/
│   └── ToastContext.tsx          # NEW: Toast notification context
└── hooks/
    └── useToast.ts               # NEW: Toast hook
```

### State Management

Toast notifications akan dikelola melalui React Context untuk memungkinkan trigger dari mana saja dalam aplikasi.

```mermaid
graph TD
    A[User Action] --> B[Component]
    B --> C{Action Type}
    C -->|Success| D[Show Success Toast]
    C -->|Error| E[Show Error Toast]
    D --> F[Auto-dismiss 3s]
    E --> F
```

## Components and Interfaces

### 1. InlineEdit Component

Komponen untuk edit data secara inline tanpa membuka form terpisah.

```typescript
interface InlineEditProps {
  value: string | number
  onSave: (value: string | number) => Promise<void> | void
  type?: 'text' | 'number' | 'currency'
  placeholder?: string
  validate?: (value: string | number) => string | null
  formatDisplay?: (value: string | number) => string
}
```

**Behavior:**
- Default: Menampilkan nilai dengan tombol edit
- Edit mode: Input field dengan tombol save/cancel
- Loading state saat menyimpan
- Error display jika validasi gagal

### 2. Toast Component

Komponen notifikasi yang muncul sementara.

```typescript
interface ToastProps {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  message: string
  duration?: number
}

interface ToastContextValue {
  toasts: ToastProps[]
  showToast: (toast: Omit<ToastProps, 'id'>) => void
  hideToast: (id: string) => void
}
```

### 3. Skeleton Component

Komponen placeholder loading.

```typescript
interface SkeletonProps {
  variant?: 'text' | 'circular' | 'rectangular' | 'card'
  width?: string | number
  height?: string | number
  className?: string
}
```

### 4. EmptyState Component

Komponen untuk menampilkan state kosong.

```typescript
interface EmptyStateProps {
  icon?: string
  title: string
  description?: string
  action?: {
    label: string
    onClick: () => void
  }
}
```

### 5. BottomNav Component

Navigasi bawah untuk mobile.

```typescript
interface BottomNavItem {
  path: string
  label: string
  icon: string
}

interface BottomNavProps {
  items: BottomNavItem[]
}
```

### 6. Enhanced Button Component

Penambahan loading state pada Button.

```typescript
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean  // NEW
  icon?: string
  children: ReactNode
}
```

## Data Models

Tidak ada perubahan pada data model. Fitur ini hanya mengubah cara data ditampilkan dan diedit.

Existing interfaces yang digunakan:
- `Project` - untuk edit harga
- `UpdateProjectDTO` - untuk update project



## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

Based on the acceptance criteria analysis, the following correctness properties have been identified:

### Property 1: Price Validation - Positive Numbers Only

*For any* string input to the price field, the validation function SHALL return valid only if the parsed value is a positive number greater than zero.

**Validates: Requirements 1.3**

### Property 2: Price Edit Round-Trip Consistency

*For any* valid price value, when saved through the inline edit component and then retrieved from storage, the returned value SHALL equal the original saved value.

**Validates: Requirements 1.4**

### Property 3: Cancel Edit Preserves Original Value

*For any* inline edit operation where the user enters a new value and then cancels, the displayed value SHALL equal the original value before editing began.

**Validates: Requirements 1.5**

### Property 4: Currency Formatting Consistency

*For any* numeric monetary value, the formatted output SHALL contain the currency symbol (Rp) and use proper thousand separators (dots for Indonesian format).

**Validates: Requirements 10.4**

## Error Handling

### Validation Errors

| Error Type | Trigger | User Feedback |
|------------|---------|---------------|
| Invalid Price | Non-numeric or negative value | Red border on input, error message below |
| Empty Required Field | Submit with empty required field | Red border, "Field required" message |
| Network Error | Failed to save to storage | Error toast notification |

### Error Display Strategy

1. **Inline Errors**: Displayed directly below the input field
2. **Toast Errors**: For system-level errors (storage, network)
3. **Form Errors**: Aggregated at form level for multiple errors

### Error Recovery

- Inline edit: Cancel button always available to revert
- Form submission: Preserve user input on error
- Storage errors: Retry mechanism with exponential backoff

## Testing Strategy

### Testing Framework

- **Unit Testing**: Vitest (already configured in project)
- **Property-Based Testing**: fast-check library
- **Component Testing**: React Testing Library

### Unit Tests

Unit tests akan mencakup:
- Component rendering tests
- User interaction tests (click, input, submit)
- Responsive behavior tests
- Error state rendering tests

### Property-Based Tests

Property-based tests akan menggunakan fast-check untuk memvalidasi:

1. **Price Validation Property**: Generate random strings and verify validation logic
2. **Round-Trip Property**: Generate random valid prices, save, retrieve, compare
3. **Cancel Preserves State Property**: Generate random edit scenarios, verify cancel behavior
4. **Currency Formatting Property**: Generate random numbers, verify format output

### Test Structure

```
src/
├── components/
│   ├── common/
│   │   ├── InlineEdit.test.tsx      # Unit + Property tests
│   │   ├── Toast.test.tsx           # Unit tests
│   │   └── ...
│   └── ...
└── utils/
    └── formatters.test.ts           # Property tests for formatting
```

### Test Annotations

Each property-based test MUST include:
- Comment referencing the correctness property: `**Feature: ui-enhancement, Property {number}: {property_text}**`
- Minimum 100 iterations per property test
