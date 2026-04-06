// src/collections/ShoppingList.ts
import type { CollectionConfig } from 'payload'

export const ShoppingList: CollectionConfig = {
  slug: 'shopping-list',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'reason', 'quantityNeeded', 'completed'],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'linkedItem',
      type: 'relationship',
      relationTo: 'items',
      maxDepth: 1,
    },
    {
      name: 'quantityNeeded',
      type: 'number',
      min: 1,
      defaultValue: 1,
    },
    {
      name: 'reason',
      type: 'select',
      defaultValue: 'manual',
      options: [
        { label: 'Manual', value: 'manual' },
        { label: 'Low Stock', value: 'low-stock' },
        { label: 'Out of Stock', value: 'out-of-stock' },
        { label: 'Maintenance Required', value: 'maintenance' },
      ],
    },
    {
      name: 'completed',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'notes',
      type: 'textarea',
    },
  ],
}
