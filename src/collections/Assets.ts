// src/collections/Assets.ts
import type { CollectionConfig } from 'payload'

export const Assets: CollectionConfig = {
  slug: 'assets',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'type', 'location', 'nextServiceDate'],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'type',
      type: 'select',
      required: true,
      options: [
        { label: 'Appliance', value: 'appliance' },
        { label: 'Home System', value: 'home-system' },
        { label: 'Tool', value: 'tool' },
        { label: 'Vehicle', value: 'vehicle' },
        { label: 'Outdoor Equipment', value: 'outdoor-equipment' },
        { label: 'Other', value: 'other' },
      ],
    },
    {
      name: 'location',
      type: 'relationship',
      relationTo: 'locations',
      maxDepth: 1,
    },
    {
      name: 'brand',
      type: 'text',
    },
    {
      name: 'model',
      type: 'text',
    },
    {
      name: 'serialNumber',
      type: 'text',
    },
    {
      name: 'purchaseDate',
      type: 'date',
    },
    {
      name: 'warrantyExpiration',
      type: 'date',
    },
    {
      name: 'manuals',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
    },
    {
      name: 'photos',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
    },
    {
      name: 'maintenanceIntervalDays',
      type: 'number',
      min: 1,
    },
    {
      name: 'lastServiceDate',
      type: 'date',
    },
    {
      name: 'nextServiceDate',
      type: 'date',
      admin: {
        position: 'sidebar',
        readOnly: true,
      },
    },
    {
      name: 'notes',
      type: 'textarea',
    },
  ],
}
