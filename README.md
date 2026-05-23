# Portal Event Kampus

Aplikasi mobile-first untuk platform event kampus dengan dua role: **Mahasiswa** dan **Panitia**. Dibangun dengan React + TypeScript + Tailwind CSS v4, bergaya fintech-inspired (gradient biru-indigo, rounded corners, soft shadows).

## Tech Stack

- React 18.3.1 + TypeScript
- Vite 6.3.5
- Tailwind CSS 4.1.12
- Lucide React (ikon)
- react-hook-form 7.55.0
- Context API (state management)

## Fitur

**Mahasiswa:** Home, Detail Event, My Tickets, Notifikasi, Profile, Profile Edit
**Panitia:** Dashboard, Create Event, QR Scanner
**Shared:** TopBar, BottomNav, Toast, DynamicModal
**Auth:** Login, Register

## Menjalankan Lokal

```bash
pnpm install
pnpm dev
```

Aplikasi akan tersedia di `http://localhost:5173`.

## Build

```bash
pnpm build
pnpm preview
```

## Struktur Folder

```
src/
├── app/
│   ├── App.tsx              # Root component + router screen
│   ├── context/             # AppContext (state global)
│   └── components/
│       ├── auth/            # Login, Register
│       ├── mahasiswa/       # Screen role mahasiswa
│       ├── panitia/         # Screen role panitia
│       ├── shared/          # TopBar, BottomNav, Toast, DynamicModal
│       ├── ui/              # shadcn/ui components
│       └── figma/           # ImageWithFallback
├── imports/                 # Asset gambar
├── styles/                  # Tailwind, theme, fonts
└── main.tsx                 # Entrypoint Vite
```

## Catatan

Project ini awalnya dibangun di Figma Make. File `__figma__entrypoint__.ts` adalah entrypoint khusus sandbox Figma Make dan diabaikan di luar lingkungan tersebut (lihat `.gitignore`).
