// src/collections/MaintenanceTasks.ts
import type { CollectionConfig } from 'payload'
import { computeNextDueAt } from '../hooks/maintenance/computeNextDueAt'

export const MaintenanceTasks: CollectionConfig = {
  slug: 'maintenance-tasks',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'asset', 'nextDueAt', 'isCritical'],
  },
  hooks: {
    beforeChange: [computeNextDueAt],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'asset',
      type: 'relationship',
      relationTo: 'assets',
      required: true,
      maxDepth: 1,
    },
    {
      name: 'taskType',
      type: 'select',
      required: true,
      options: [
        { label: 'Inspection', value: 'inspection' },
        { label: 'Replacement', value: 'replacement' },
        { label: 'Cleaning', value: 'cleaning' },
        { label: 'Service', value: 'service' },
        { label: 'Test', value: 'test' },
        { label: 'Other', value: 'other' },
      ],
    },
    {
      name: 'frequency',
      type: 'group',
      fields: [
        {
          name: 'type',
          type: 'select',
          required: true,
          defaultValue: 'custom-days',
          options: [
            { label: 'Monthly', value: 'monthly' },
            { label: 'Quarterly', value: 'quarterly' },
            { label: 'Yearly', value: 'yearly' },
            { label: 'Custom Days', value: 'custom-days' },
            { label: 'Manual', value: 'manual' },
          ],
        },
        {
          name: 'everyNDays',
          type: 'number',
          min: 1,
          admin: {
            condition: (_, siblingData) => siblingData?.type === 'custom-days',
          },
        },
      ],
    },
    {
      name: 'assignedTo',
      type: 'relationship',
      relationTo: 'users',
      hasMany: true,
    },
    {
      name: 'partsNeeded',
      type: 'relationship',
      relationTo: 'items',
      hasMany: true,
    },
    {
      name: 'lastCompletedAt',
      type: 'date',
    },
    {
      name: 'nextDueAt',
      type: 'date',
      admin: {
        readOnly: true,
        position: 'sidebar',
      },
    },
    {
      name: 'isCritical',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'estimatedCost',
      type: 'number',
      min: 0,
      admin: { description: 'Expected cost for parts and/or labour.' },
    },
    {
      name: 'serviceVendor',
      type: 'text',
      admin: { description: 'Preferred vendor or contractor.' },
    },
    {
      name: 'lastCompletedBy',
      type: 'relationship',
      relationTo: 'users',
    },
    {
      name: 'instructions',
      type: 'textarea',
    },
    {
      name: 'completionNotes',
      type: 'textarea',
      admin: { description: 'Notes from the most recent completion.' },
    },
    {
      name: 'attachments',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      admin: { description: 'Receipts, photos, service reports.' },
    },
    {
      name: 'notes',
      type: 'textarea',
    },
  ],
}
