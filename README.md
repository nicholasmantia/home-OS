# HomeOS

**HomeOS** is a self-hosted home management system built on [Payload CMS](https://payloadcms.com) and Next.js. It tracks inventory, chores, maintenance tasks, assets, and shopping lists for a household — with a custom admin dashboard that surfaces what needs attention today.

## Features

- **Inventory tracking** — items with quantity, stock status, location, photos, aliases, condition, expiry date, and consumable-specific metadata (reorder quantity, preferred store/brand, subscribe-and-save flag)
- **Auto stock status** — items automatically transition between `in-stock`, `low-stock`, and `out-of-stock` based on quantity and a configurable threshold; `lastRestockedAt` set automatically on restock
- **Shopping list automation** — low/out-of-stock items auto-enqueue; restocking auto-completes open entries; one open entry per item; `completedAt` set automatically; preferred store + sort order support
- **Chore scheduling** — recurring chores with `daily`, `weekly`, `monthly`, `custom-days`, and `one-time` frequencies; `nextDueAt` auto-computed; day-of-week targeting for weekly chores; estimated minutes + points
- **Maintenance tasks** — asset-linked tasks with `monthly`/`quarterly`/`yearly`/`custom-days`/`manual` scheduling; auto-computed `nextDueAt`; service vendor, estimated cost, attachments
- **Event / history collections** — `ChoreCompletions`, `MaintenanceEvents`, and `InventoryAdjustments` track full audit trails as first-class records
- **Asset registry** — appliances, home systems, tools, vehicles, and outdoor equipment with manuals, photos, warranty info, and service history
- **Hierarchical locations** — rooms, shelves, bins, drawers, etc. with parent-child nesting, a computed `fullLocationPath`, photos, sort order, and active/inactive toggle
- **Dashboard** — 7 at-a-glance widgets: stock alerts, open shopping list, overdue maintenance, upcoming maintenance, overdue chores, upcoming chores, and data hygiene (items without locations, unassigned chores)
- **Category defaults** — consumable, cleaning, and house-supply items get sensible `lowStockThreshold` and `unit` defaults on creation
- **House Settings** — global config for house name, default thresholds, and dashboard preferences

## Tech Stack

| Layer | Technology |
|---|---|
| CMS / API | [Payload CMS 3.x](https://payloadcms.com) |
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| Database | PostgreSQL via `@payloadcms/db-postgres` |
| Language | TypeScript |
| Package manager | pnpm |
| Testing | Vitest (integration) + Playwright (e2e) |

## Project Structure

```
src/
├── app/
│   ├── (frontend)/          # Public-facing frontend
│   └── (payload)/           # Payload admin panel routes
├── collections/
│   ├── Assets.ts                 # Appliances, tools, home systems
│   ├── ChoreCompletions.ts       # Completion history for chores
│   ├── Chores.ts                 # Recurring household chores
│   ├── InventoryAdjustments.ts   # Item quantity change history
│   ├── Items.ts                  # Inventory items
│   ├── Locations.ts              # Rooms, shelves, bins (hierarchical)
│   ├── MaintenanceEvents.ts      # Completion history for maintenance tasks
│   ├── MaintenanceTasks.ts       # Asset-linked maintenance schedules
│   ├── Media.ts                  # Uploads
│   ├── ShoppingList.ts           # Auto-managed shopping queue
│   └── Users.ts                  # Auth + roles
├── components/
│   └── Dashboard.tsx        # Admin dashboard with 7 widgets
├── globals/
│   └── HouseSettings.ts     # House-wide configuration
└── hooks/
    ├── chores/
    │   └── computeChoreNextDueAt.ts
    ├── items/
    │   ├── applyCategoryDefaults.ts
    │   ├── closeShoppingListOnRestock.ts
    │   ├── enqueueShoppingList.ts
    │   └── syncStockStatus.ts
    └── maintenance/
        └── computeNextDueAt.ts
tests/
├── e2e/                     # Playwright end-to-end tests
├── int/                     # Vitest integration tests
└── helpers/                 # Seed and login utilities
```

## Collections

### Items
Household inventory. Key behaviours:
- `status` (`in-stock` / `low-stock` / `out-of-stock` / `archived`) computed automatically before every save
- `lastRestockedAt` set automatically when status transitions back to `in-stock`
- `fullLocationPath` virtual field resolves nested location hierarchy
- `aliases` array for nicknames and alternate names (improves search)
- `expiryDate` field (conditional on consumable/cleaning/kitchen/house-supply)
- `condition` select (conditional on tool/hardware/seasonal/storage): new, good, fair, poor, needs-repair
- `isFavorite` and `pinToDashboard` sidebar checkboxes
- `consumableDetails` group (conditional on `consumable`): reorder quantity, preferred store/brand, reorder URL, subscribe-and-save, must-buy

### Locations
Hierarchical. A location can have a `parentLocation`, giving paths like `Garage > Tool Wall > Red Bin`. `fullLocationPath` is a virtual read-only field. Also has `photo`, `sortOrder`, and `isActive` (inactive locations hidden from pickers).

### Chores
Recurring tasks with `daily`, `weekly`, `monthly`, `custom-days`, or `one-time` frequency. `nextDueAt` auto-computed from `lastCompletedAt`. Weekly chores support `daysOfWeek` targeting. Fields: `estimatedMinutes`, `points`.

### Maintenance Tasks
Asset-linked tasks with `monthly`/`quarterly`/`yearly`/`custom-days`/`manual` scheduling. `nextDueAt` auto-computed. Fields: `estimatedCost`, `serviceVendor`, `lastCompletedBy`, `completionNotes`, `attachments`.

### Assets
Physical assets (appliances, tools, vehicles). Includes `photos`, `manuals`, warranty dates, and service history.

### Shopping List
Entries are auto-created when items go low/out-of-stock and auto-completed when items are restocked. Only one open entry per item. `completedAt` is set automatically when `completed` is toggled. Fields: `preferredStore`, `linkedLocation`, `sortOrder`, `purchasedAt`.

### Event / History Collections

| Collection | Tracks |
|---|---|
| `ChoreCompletions` | Each time a chore is completed (who, when, minutes, points) |
| `MaintenanceEvents` | Each maintenance completion (vendor, cost, attachments, notes) |
| `InventoryAdjustments` | Each quantity change (previous/new quantity, reason) |

These are standalone records. Wire up auto-creation in hooks as needed.

### House Settings (Global)
- `houseName` — displayed in the admin panel
- `defaultLowStockThreshold` — fallback threshold for new items
- `shoppingDefaults.autoCreateShoppingListItems`
- Dashboard widget visibility toggles

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm
- PostgreSQL (or Docker)

### Local Setup

```bash
# 1. Install dependencies
pnpm install

# 2. Copy environment variables
cp test.env .env
# Edit .env — set DATABASE_URL and PAYLOAD_SECRET

# 3. Start dev server
pnpm dev
```

Open [http://localhost:3000/admin](http://localhost:3000/admin) to access the admin panel. Create your first admin user on first launch.

### Docker

A `docker-compose.yml` is included for running PostgreSQL locally:

```bash
docker-compose up -d   # start postgres in background
pnpm dev               # then start the app
```

### Environment Variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `PAYLOAD_SECRET` | Random secret for signing JWTs and encrypting data |

## Scripts

```bash
pnpm dev                   # Start development server
pnpm build                 # Production build
pnpm start                 # Serve production build
pnpm generate:types        # Regenerate payload-types.ts after schema changes
pnpm generate:importmap    # Regenerate admin import map after adding components
pnpm test                  # Run all tests
pnpm test:int              # Vitest integration tests only
pnpm test:e2e              # Playwright e2e tests only
pnpm lint                  # ESLint
```

> **After any schema change:** run `pnpm generate:types` to keep `src/payload-types.ts` in sync.
> **After adding admin components:** run `pnpm generate:importmap`.

## Development Notes

### Hook Safety
All nested Payload operations inside hooks pass `req` to maintain transaction atomicity and prevent FK constraint violations on freshly-created records.

The `closeShoppingListOnRestock` and `enqueueShoppingList` hooks use a deduplication check (`completed: false` + `linkedItem`) so the shopping list stays clean.

The `setCompletedAt` hook on ShoppingList sets `completedAt` automatically when `completed` is toggled, and clears it if uncompleted.

### Category Defaults
`applyCategoryDefaults` runs on `create` only and sets `unit: 'count'` and `lowStockThreshold: 1` for consumable-type categories if those fields are not explicitly provided.

### Virtual Fields
`fullLocationPath` is a `virtual: true` text field using an `afterRead` hook. It traverses `parentLocation` up to the depth Payload populates (currently `maxDepth: 2`). It does not exist in the database.

### Event Collections
`ChoreCompletions`, `MaintenanceEvents`, and `InventoryAdjustments` are plain collections. Create records manually via the admin panel or wire them up to `afterChange` hooks using context flags to avoid loops.

