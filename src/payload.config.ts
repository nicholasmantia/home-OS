import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Locations } from './collections/Locations'
import { Assets } from './collections/Assets'
import { Items } from './collections/Items'
import { Chores } from './collections/Chores'
import { ChoreCompletions } from './collections/ChoreCompletions'
import { MaintenanceTasks } from './collections/MaintenanceTasks'
import { MaintenanceEvents } from './collections/MaintenanceEvents'
import { ShoppingList } from './collections/ShoppingList'
import { InventoryAdjustments } from './collections/InventoryAdjustments'
import { HouseSettings } from './globals/HouseSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    components: {
      views: {
        dashboard: {
          Component: '/components/Dashboard',
        },
      },
    },
  },
  collections: [
    Users,
    Media,
    Locations,
    Assets,
    Items,
    Chores,
    ChoreCompletions,
    MaintenanceTasks,
    MaintenanceEvents,
    ShoppingList,
    InventoryAdjustments,
  ],
  globals: [HouseSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  sharp,
  plugins: [],
})
