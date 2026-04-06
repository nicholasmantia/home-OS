// src/collections/ChoreCompletions.ts
import type { CollectionConfig } from 'payload'

export const ChoreCompletions: CollectionConfig = {
  slug: 'chore-completions',
  admin: {
    useAsTitle: 'id',
    defaultColumns: ['chore', 'completedAt', 'completedBy', 'minutesTaken'],
  },
  fields: [
    {
      name: 'chore',
      type: 'relationship',
      relationTo: 'chores',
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
      name: 'minutesTaken',
      type: 'number',
      min: 0,
      admin: { description: 'Actual time spent in minutes.' },
    },
    {
      name: 'pointsEarned',
      type: 'number',
      min: 0,
    },
    {
      name: 'notes',
      type: 'textarea',
    },
  ],
  timestamps: true,
}
