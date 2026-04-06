// src/hooks/items/syncStockStatus.ts
import type { CollectionBeforeChangeHook } from 'payload'

export const syncStockStatus: CollectionBeforeChangeHook = async ({ data }) => {
  const quantity = typeof data.quantity === 'number' ? data.quantity : 0
  const threshold = typeof data.lowStockThreshold === 'number' ? data.lowStockThreshold : null

  if (data.status === 'archived') return data

  if (quantity <= 0) {
    data.status = 'out-of-stock'
    return data
  }

  if (threshold !== null && quantity <= threshold) {
    data.status = 'low-stock'
    return data
  }

  data.status = 'in-stock'
  return data
}
