// src/globals/HouseSettings.ts
import type { GlobalConfig } from 'payload'

export const HouseSettings: GlobalConfig = {
  slug: 'house-settings',
  label: 'House Settings',
  fields: [
    {
      name: 'houseName',
      type: 'text',
      required: true,
      defaultValue: 'Our Home',
    },
    {
      name: 'defaultLowStockThreshold',
      type: 'number',
      min: 0,
      defaultValue: 1,
    },
    {
      name: 'shoppingDefaults',
      type: 'group',
      fields: [
        {
          name: 'autoCreateShoppingListItems',
          type: 'checkbox',
          defaultValue: true,
        },
      ],
    },
    {
      name: 'dashboard',
      type: 'group',
      fields: [
        {
          name: 'showLowStockWidget',
          type: 'checkbox',
          defaultValue: true,
        },
        {
          name: 'showUpcomingMaintenanceWidget',
          type: 'checkbox',
          defaultValue: true,
        },
        {
          name: 'showChoresWidget',
          type: 'checkbox',
          defaultValue: true,
        },
      ],
    },
  ],
}
