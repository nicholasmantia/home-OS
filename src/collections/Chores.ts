// src/collections/Chores.ts
import type { CollectionConfig } from 'payload'
import { computeChoreNextDueAt } from '../hooks/chores/computeChoreNextDueAt'

export const Chores: CollectionConfig = {
  slug: 'chores',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'assignedTo', 'nextDueAt', 'status'],
  },
  hooks: {
    beforeChange: [computeChoreNextDueAt],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'area',
      type: 'relationship',
      relationTo: 'locations',
      maxDepth: 1,
    },
    {
      name: 'assignedTo',
      type: 'relationship',
      relationTo: 'users',
      hasMany: true,
    },
    {
      name: 'frequency',
      type: 'group',
      fields: [
        {
          name: 'type',
          type: 'select',
          defaultValue: 'weekly',
          options: [
            { label: 'Daily', value: 'daily' },
            { label: 'Weekly', value: 'weekly' },
            { label: 'Monthly', value: 'monthly' },
            { label: 'Custom Days', value: 'custom-days' },
            { label: 'One Time', value: 'one-time' },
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
      name: 'priority',
      type: 'select',
      defaultValue: 'medium',
      options: [
        { label: 'Low', value: 'low' },
        { label: 'Medium', value: 'medium' },
        { label: 'High', value: 'high' },
      ],
    },
    {
      name: 'lastCompletedAt',
      type: 'date',
    },
    {
      name: 'nextDueAt',
      type: 'date',
      admin: { readOnly: true, position: 'sidebar' },
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'active',
      options: [
        { label: 'Active', value: 'active' },
        { label: 'Paused', value: 'paused' },
        { label: 'Archived', value: 'archived' },
      ],
    },
    {
      name: 'instructions',
      type: 'textarea',
    },
  ],
}
