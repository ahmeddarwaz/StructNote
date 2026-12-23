# Struct Note

A modern, Notion-inspired collaborative workspace for structuring knowledge with hierarchical notes, rich block-based editing, and real-time synchronization. Built with Next.js, TypeScript, Convex, Clerk, and Edge Store.

**Live Demo:** [https://struct-note-app.vercel.app](https://struct-note-app.vercel.app)

---

## Key Features

- **Block-Based Rich-Text Editor** — Powered by BlockNote with slash commands, inline media uploads, and debounced auto-save.
- **Hierarchical & Nested Notes** — Organize documents in an infinitely nestable sidebar tree with custom emoji icons and cover images.
- **Real-Time Bidirectional Sync** — Instant reactive queries and mutations backed by Convex for live updates across sessions.
- **Public Note Publishing** — Share any note as a read-only public preview link with one click.
- **Trash & Recovery** — Soft-delete notes into a searchable Trash modal with recursive restore and permanent deletion.
- **Quick Search (`Cmd/Ctrl + K`)** — Command palette for fast keyboard-driven document navigation.
- **Distributed Cloud Storage** — Cover image and inline file uploads handled through Edge Store.
- **Authentication Ready** — Integrated with Clerk and Convex Auth configuration for user management.
- **Light & Dark Mode** — System-aware theme switching via `next-themes` and Tailwind CSS.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Framework** | Next.js (App Router), React 19, TypeScript |
| **Backend & Realtime DB** | Convex |
| **Authentication** | Clerk |
| **File Storage** | Edge Store |
| **Rich-Text Editor** | BlockNote (`@blocknote/react`, `@blocknote/mantine`) |
| **Styling & UI** | Tailwind CSS v4, Radix UI, shadcn/ui, Lucide Icons, Sonner |
| **State Management** | Zustand |
| **Deployment** | Vercel |

---

## Project Structure

```text
struct-note/
├── app/
│   ├── (marketing)/        # Landing page, navbar, hero, and footer
│   ├── (main)/             # Authenticated workspace, sidebar, and document editor routes
│   ├── (public)/           # Read-only public document preview routes
│   ├── api/edgestore/      # Edge Store upload/delete API route handler
│   ├── layout.tsx          # Root layout with Convex, Edge Store, Theme, and Modal providers
│   └── error.tsx           # Global error boundary
├── components/
│   ├── modals/             # Confirm, cover image, and settings modals
│   ├── providers/          # Convex, theme, and modal providers
│   ├── ui/                 # Reusable shadcn/ui primitives
│   ├── upload/             # Edge Store upload progress and provider components
│   ├── cover.tsx           # Document cover image banner
│   ├── editor.tsx          # BlockNote rich-text editor wrapper
│   ├── icon-picker.tsx     # Emoji icon selector
│   ├── search-command.tsx  # Quick search command palette
│   └── toolbar.tsx         # Document title, icon, and cover controls
├── convex/
│   ├── schema.ts           # Convex database schema (documents table + indexes)
│   ├── documents.ts        # Queries and mutations (CRUD, archive, restore, publish)
│   └── auth.config.ts      # Convex authentication provider config
├── hooks/                  # Zustand stores & utility hooks (search, settings, cover, origin)
├── lib/                    # Edge Store client and utility helpers
└── public/                 # Static brand logos and light/dark illustrations
```

---

## Local Development Setup

### Prerequisites

- **Node.js** 20+ and **npm**
- A [Convex](https://convex.dev) account
- A [Clerk](https://clerk.com) account (for authentication)
- An [Edge Store](https://edgestore.dev) account (for image/file uploads)

### 1. Clone the repository

```bash
git clone https://github.com/ahmeddarwaz/struct-note.git
cd struct-note
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

```env
# Convex
CONVEX_DEPLOYMENT=dev:your-convex-deployment
NEXT_PUBLIC_CONVEX_URL=https://your-convex-deployment.convex.cloud

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_clerk_publishable_key
CLERK_SECRET_KEY=sk_test_your_clerk_secret_key
CLERK_JWT_ISSUER_DOMAIN=https://your-clerk-domain.clerk.accounts.dev

# Edge Store
EDGE_STORE_ACCESS_KEY=your_edgestore_access_key
EDGE_STORE_SECRET_KEY=your_edgestore_secret_key
```

### 4. Start the development servers

Run Convex in one terminal:

```bash
npx convex dev
```

Run the Next.js app in a second terminal:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Screenshots

> _Add UI screenshots here (e.g., landing page, workspace editor, dark mode, and public preview)._

<!--
![Landing Page](./public/screenshots/landing.png)
![Workspace Editor](./public/screenshots/editor.png)
![Dark Mode](./public/screenshots/dark-mode.png)
-->

---

## License

This project is open source and available under the MIT License.
