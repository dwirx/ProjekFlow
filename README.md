# ProjekFlow

Dashboard manajemen proyek, klien, revenue, dan maintenance dalam satu sistem. Responsive dan mobile-friendly.

## Fitur

- **Dashboard** - Ringkasan statistik, deadline tracker, revenue, dan activity feed
- **Manajemen Klien** - CRUD klien dengan relasi proyek dan maintenance
- **Manajemen Proyek** - Tracking progress, status, deadline, dan revenue
- **Maintenance** - Kelola kontrak maintenance dengan scheduling
- **Activity Log** - Riwayat semua aktivitas sistem
- **Responsive Design** - Tampilan optimal di desktop dan mobile

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router v6
- LocalStorage untuk persistensi data

## Instalasi

```bash
# Clone repository
git clone <repo-url>
cd projek-flow

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

## Scripts

| Command | Deskripsi |
|---------|-----------|
| `npm run dev` | Jalankan development server |
| `npm run build` | Build untuk production |
| `npm run preview` | Preview production build |
| `npm run test` | Jalankan tests |
| `npm run lint` | Jalankan ESLint |

## Struktur Folder

```
src/
├── components/
│   ├── common/       # Reusable UI components
│   ├── dashboard/    # Dashboard widgets
│   ├── forms/        # Form components
│   └── layout/       # Layout components
├── context/          # React Context & Reducers
├── hooks/            # Custom hooks
├── pages/            # Page components
├── services/         # Business logic services
├── types/            # TypeScript types
└── utils/            # Utility functions
```

## Fitur Utama

### Dashboard
- Stat cards dengan ringkasan data
- Project status overview dengan progress bar
- Deadline tracker (overdue, hari ini, minggu ini)
- Revenue statistics
- Client overview (aktif, baru, tidak aktif)
- Maintenance summary
- Activity feed
- Quick actions

### Klien
- Tambah, edit, hapus klien
- Detail klien dengan proyek dan maintenance terkait
- Total revenue per klien
- Responsive table/card view

### Proyek
- Tambah, edit, hapus proyek
- Filter berdasarkan status dan klien
- Sort berdasarkan revenue
- Update progress
- Mark as completed
- Status: Planning, In Progress, Review, Completed, On Hold

### Maintenance
- Tambah, edit, hapus maintenance
- Filter berdasarkan status
- Update status inline
- Status: Open, Ongoing, Closed

## Penggunaan

1. **Tambah Klien** - Buka halaman Klien → Tambah Klien
2. **Tambah Proyek** - Buka halaman Proyek → Tambah Proyek (pilih klien)
3. **Update Progress** - Klik proyek → Update progress percentage
4. **Tambah Maintenance** - Buka halaman Maintenance → Tambah Maintenance

## Data Storage

Data disimpan di browser localStorage dengan prefix `projekflow_`. Data akan persist selama tidak di-clear browser storage.

## Responsive Design

Aplikasi ini fully responsive:
- **Mobile** - Sidebar menjadi drawer, cards layout
- **Tablet** - Grid 2 kolom
- **Desktop** - Full layout dengan sidebar tetap

## License

MIT
