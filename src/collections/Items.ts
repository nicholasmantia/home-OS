// src/collections/Items.ts
import type { CollectionConfig } from 'payload'
import { syncStockStatus } from '../hooks/items/syncStockStatus'
import { enqueueShoppingList } from '../hooks/items/enqueueShoppingList'
import { closeShoppingListOnRestock } from '../hooks/items/closeShoppingListOnRestock'
import { applyCategoryDefaults } from '../hooks/items/applyCategoryDefaults'

export const Items: CollectionConfig = {
  slug: 'items',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', 'quantity', 'status', 'fullLocationPath'],
  },
  hooks: {
    beforeChange: [applyCategoryDefaults, syncStockStatus],
    afterChange: [enqueueShoppingList, closeShoppingListOnRestock],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'aliases',
      type: 'array',
      fields: [{ name: 'alias', type: 'text', required: true }],
      admin: { description: 'Alternative names, nicknames, or brand names for easier searching.' },
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Tool', value: 'tool' },
        { label: 'Consumable', value: 'consumable' },
        { label: 'Cleaning Supply', value: 'cleaning' },
        { label: 'House Supply', value: 'house-supply' },
        { label: 'Kitchen', value: 'kitchen' },
        { label: 'Seasonal', value: 'seasonal' },
        { label: 'Decor', value: 'decor' },
        { label: 'Hardware', value: 'hardware' },
        { label: 'Storage', value: 'storage' },
        { label: 'Other', value: 'other' },
      ],
    },
    {
      name: 'subcategory',
      type: 'text',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'quantity',
          type: 'number',
          required: true,
          defaultValue: 1,
          min: 0,
        },
        {
          name: 'unit',
          type: 'select',
          defaultValue: 'count',
          options: [
            { label: 'Count', value: 'count' },
            { label: 'Bottle', value: 'bottle' },
            { label: 'Box', value: 'box' },
            { label: 'Pack', value: 'pack' },
            { label: 'Roll', value: 'roll' },
            { label: 'Bag', value: 'bag' },
            { label: 'Tube', value: 'tube' },
            { label: 'Other', value: 'other' },
          ],
        },
      ],
    },
    {
      name: 'lowStockThreshold',
      type: 'number',
      min: 0,
      admin: {
        condition: (_, siblingData) =>
          siblingData?.category === 'consumable' ||
          siblingData?.category === 'cleaning' ||
          siblingData?.category === 'house-supply',
        description: 'When quantity falls to or below this value, item becomes low stock.',
      },
    },
    {
      name: 'expiryDate',
      type: 'date',
      admin: {
        condition: (_, siblingData) =>
          ['consumable', 'cleaning', 'kitchen', 'house-supply'].includes(siblingData?.category),
        description: 'Optional expiry or best-before date.',
      },
    },
    {
      name: 'condition',
      type: 'select',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Good', value: 'good' },
        { label: 'Fair', value: 'fair' },
        { label: 'Poor', value: 'poor' },
        { label: 'Needs Repair', value: 'needs-repair' },
      ],
      admin: {
        condition: (_, siblingData) =>
          ['tool', 'hardware', 'seasonal', 'storage'].includes(siblingData?.category),
        description: 'Physical condition of this item.',
      },
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'in-stock',
      admin: {
        readOnly: true,
        position: 'sidebar',
      },
      options: [
        { label: 'In Stock', value: 'in-stock' },
        { label: 'Low Stock', value: 'low-stock' },
        { label: 'Out of Stock', value: 'out-of-stock' },
        { label: 'Archived', value: 'archived' },
      ],
    },
    {
      name: 'lastRestockedAt',
      type: 'date',
      admin: {
        readOnly: true,
        position: 'sidebar',
        description: 'Set automatically when item is restocked.',
      },
    },
    {
      name: 'isFavorite',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    {
      name: 'pinToDashboard',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Pin this item to the home dashboard.' },
    },
    {
      name: 'location',
      type: 'relationship',
      relationTo: 'locations',
      maxDepth: 2,
    },
    {
      name: 'fullLocationPath',
      type: 'text',
      virtual: true,
      admin: { readOnly: true, description: 'e.g. Kitchen > Pantry > Top Shelf' },
      hooks: {
        afterRead: [
          ({ data }) => {
            const loc = data?.location
            if (!loc || typeof loc !== 'object') return null
            const parts: string[] = [loc.name]
            let parent = loc.parentLocation
            while (parent && typeof parent === 'object') {
              parts.unshift(parent.name)
              parent = parent.parentLocation
            }
            return parts.join(' > ')
          },
        ],
      },
    },
    {
      name: 'linkedAsset',
      type: 'relationship',
      relationTo: 'assets',
      admin: {
        description: 'Optional: tie this item to an asset, e.g. furnace filter for HVAC unit.',
      },
    },
    {
      name: 'brand',
      type: 'text',
    },
    {
      name: 'barcodeOrSku',
      type: 'text',
    },
    {
      name: 'replacementURL',
      type: 'text',
    },
    {
      name: 'purchaseInfo',
      type: 'group',
      fields: [
        {
          name: 'purchaseDate',
          type: 'date',
        },
        {
          name: 'purchasePrice',
          type: 'number',
          min: 0,
        },
        {
          name: 'vendor',
          type: 'text',
        },
      ],
    },
    {
      name: 'photos',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
    },
    {
      name: 'consumableDetails',
      type: 'group',
      admin: {
        condition: (data) => data?.category === 'consumable',
        description: 'Extra metadata for consumable items.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'reorderQuantity',
              type: 'number',
              min: 1,
              admin: { description: 'How many to buy when restocking.' },
            },
            { name: 'preferredStore', type: 'text' },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'preferredBrand', type: 'text' },
            {
              name: 'reorderURL',
              type: 'text',
              admin: { description: 'Link to buy online.' },
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'subscribeAndSaveEligible',
              type: 'checkbox',
              defaultValue: false,
            },
            {
              name: 'mustBuy',
              type: 'checkbox',
              defaultValue: false,
              admin: { description: 'Non-optional — always restock.' },
            },
          ],
        },
      ],
    },
    {
      name: 'notes',
      type: 'textarea',
    },
    {
      name: 'tags',
      type: 'array',
      fields: [
        {
          name: 'tag',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
}
