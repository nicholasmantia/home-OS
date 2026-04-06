// src/hooks/maintenance/computeNextDueAt.ts
import type { CollectionBeforeChangeHook } from 'payload'

const addDays = (dateString: string, days: number): string => {
  const date = new Date(dateString)
  date.setDate(date.getDate() + days)
  return date.toISOString()
}

export const computeNextDueAt: CollectionBeforeChangeHook = async ({ data }) => {
  const lastCompletedAt = data.lastCompletedAt
  const frequencyType = data?.frequency?.type
  const everyNDays = data?.frequency?.everyNDays

  if (!lastCompletedAt || !frequencyType) return data

  if (frequencyType === 'manual') {
    data.nextDueAt = null
    return data
  }

  if (frequencyType === 'monthly') {
    data.nextDueAt = addDays(lastCompletedAt, 30)
    return data
  }

  if (frequencyType === 'quarterly') {
    data.nextDueAt = addDays(lastCompletedAt, 90)
    return data
  }

  if (frequencyType === 'yearly') {
    data.nextDueAt = addDays(lastCompletedAt, 365)
    return data
  }

  if (frequencyType === 'custom-days' && everyNDays) {
    data.nextDueAt = addDays(lastCompletedAt, everyNDays)
  }

  return data
}
