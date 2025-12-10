# ProjekFlow

Dashboard manajemen proyek, klien, revenue, dan maintenance dalam satu sistem.

## Fitur

- **Dashboard** - Ringkasan statistik, deadline tracker, revenue, dan activity feed
- **Manajemen Klien** - CRUD klien dengan relasi proyek dan maintenance
- **Manajemen Proyek** - Tracking progress, status, deadline, dan revenue
- **Maintenance** - Kelola kontrak maintenance dengan scheduling
- **Activity Log** - Riwayat semua aktivitas sistem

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

## Penggunaan

1. **Tambah Klien** - Buka halaman Clients → Add Client
2. **Tambah Proyek** - Buka halaman Projects → Add Project (pilih klien)
3. **Update Progress** - Klik proyek → Update progress percentage
4. **Tambah Maintenance** - Buka halaman Maintenance → Add Maintenance

## Data Storage

Data disimpan di browser localStorage dengan prefix `projekflow_`. Data akan persist selama tidak di-clear browser storage.

## License

MIT
# ProjekFlow
