// src/collections/Locations.ts
import type { CollectionConfig } from 'payload'

export const Locations: CollectionConfig = {
  slug: 'locations',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'type', 'fullLocationPath'],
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
      defaultValue: 'room',
      options: [
        { label: 'Room', value: 'room' },
        { label: 'Closet', value: 'closet' },
        { label: 'Shelf', value: 'shelf' },
        { label: 'Bin', value: 'bin' },
        { label: 'Drawer', value: 'drawer' },
        { label: 'Cabinet', value: 'cabinet' },
        { label: 'Outdoor Area', value: 'outdoor' },
      ],
    },
    {
      name: 'parentLocation',
      type: 'relationship',
      relationTo: 'locations',
      required: false,
      maxDepth: 2,
    },
    {
      name: 'notes',
      type: 'textarea',
    },
    {
      name: 'labelCode',
      type: 'text',
      admin: {
        description: 'Optional short printed label, e.g. GAR-A-02',
      },
    },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'sortOrder',
      type: 'number',
      defaultValue: 0,
      admin: { description: 'Lower numbers appear first in sorted lists.' },
    },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
      admin: { description: 'Inactive locations are hidden from pickers.' },
    },
    {
      name: 'fullLocationPath',
      type: 'text',
      virtual: true,
      admin: {
        readOnly: true,
        description: 'Auto-computed full path, e.g. Kitchen > Pantry > Top Shelf',
      },
      hooks: {
        afterRead: [
          ({ data }) => {
            if (!data?.name) return null
            const parts: string[] = [data.name]
            let parent = data.parentLocation
            while (parent && typeof parent === 'object') {
              parts.unshift(parent.name)
              parent = parent.parentLocation
            }
            return parts.join(' > ')
          },
        ],
      },
    },
  ],
}
