// src/collections/ShoppingList.ts
import type { CollectionConfig } from 'payload'
import { setCompletedAt } from '../hooks/shopping/setCompletedAt'

export const ShoppingList: CollectionConfig = {
  slug: 'shopping-list',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'reason', 'quantityNeeded', 'completed'],
  },
  hooks: {
    beforeChange: [setCompletedAt],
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
      name: 'preferredStore',
      type: 'text',
    },
    {
      name: 'linkedLocation',
      type: 'relationship',
      relationTo: 'locations',
      maxDepth: 1,
      admin: { description: 'Store or location where this item is typically purchased.' },
    },
    {
      name: 'sortOrder',
      type: 'number',
      defaultValue: 0,
      admin: { description: 'Manual sort order within the shopping list.' },
    },
    {
      name: 'purchasedAt',
      type: 'date',
      admin: { description: 'When the item was physically purchased.' },
    },
    {
      name: 'completedAt',
      type: 'date',
      admin: { readOnly: true, description: 'Set automatically when marked as completed.' },
    },
    {
      name: 'notes',
      type: 'textarea',
    },
  ],
}
