// src/hooks/items/applyCategoryDefaults.ts
import type { CollectionBeforeChangeHook } from 'payload'

const DEFAULTS: Record<string, { unit?: string; lowStockThreshold?: number }> = {
  consumable: { unit: 'count', lowStockThreshold: 1 },
  cleaning: { unit: 'count', lowStockThreshold: 1 },
  'house-supply': { unit: 'count', lowStockThreshold: 1 },
  kitchen: { unit: 'count', lowStockThreshold: 1 },
}

export const applyCategoryDefaults: CollectionBeforeChangeHook = async ({ data, operation }) => {
  if (operation !== 'create') return data

  const defaults = DEFAULTS[data.category]
  if (!defaults) return data

  if (data.unit == null && defaults.unit) {
    data.unit = defaults.unit
  }

  if (data.lowStockThreshold == null && defaults.lowStockThreshold != null) {
    data.lowStockThreshold = defaults.lowStockThreshold
  }

  return data
}
