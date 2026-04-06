// src/collections/InventoryAdjustments.ts
import type { CollectionConfig } from 'payload'

export const InventoryAdjustments: CollectionConfig = {
  slug: 'inventory-adjustments',
  admin: {
    useAsTitle: 'id',
    defaultColumns: ['item', 'adjustedAt', 'adjustedBy', 'reason', 'newQuantity'],
  },
  fields: [
    {
      name: 'item',
      type: 'relationship',
      relationTo: 'items',
      required: true,
      maxDepth: 1,
    },
    {
      name: 'adjustedAt',
      type: 'date',
      required: true,
      defaultValue: () => new Date().toISOString(),
    },
    {
      name: 'adjustedBy',
      type: 'relationship',
      relationTo: 'users',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'previousQuantity',
          type: 'number',
          admin: { description: 'Quantity before adjustment.' },
        },
        {
          name: 'newQuantity',
          type: 'number',
          required: true,
          admin: { description: 'Quantity after adjustment.' },
        },
      ],
    },
    {
      name: 'reason',
      type: 'select',
      required: true,
      defaultValue: 'restock',
      options: [
        { label: 'Restock', value: 'restock' },
        { label: 'Consumed', value: 'consume' },
        { label: 'Manual Correction', value: 'correction' },
        { label: 'Expired / Discarded', value: 'expiry' },
        { label: 'Damaged / Lost', value: 'damage' },
        { label: 'Other', value: 'other' },
      ],
    },
    {
      name: 'notes',
      type: 'textarea',
    },
  ],
  timestamps: true,
}
