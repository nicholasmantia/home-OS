// src/collections/MaintenanceEvents.ts
import type { CollectionConfig } from 'payload'

export const MaintenanceEvents: CollectionConfig = {
  slug: 'maintenance-events',
  admin: {
    useAsTitle: 'id',
    defaultColumns: ['task', 'completedAt', 'completedBy', 'cost'],
  },
  fields: [
    {
      name: 'task',
      type: 'relationship',
      relationTo: 'maintenance-tasks',
      required: true,
      maxDepth: 1,
    },
    {
      name: 'completedAt',
      type: 'date',
      required: true,
      defaultValue: () => new Date().toISOString(),
    },
    {
      name: 'completedBy',
      type: 'relationship',
      relationTo: 'users',
    },
    {
      name: 'vendor',
      type: 'text',
      admin: { description: 'Service vendor or contractor who performed the work.' },
    },
    {
      name: 'cost',
      type: 'number',
      min: 0,
    },
    {
      name: 'nextDueDateOverride',
      type: 'date',
      admin: { description: 'Override the auto-computed next due date for this task.' },
    },
    {
      name: 'completionNotes',
      type: 'textarea',
    },
    {
      name: 'attachments',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
    },
  ],
  timestamps: true,
}
