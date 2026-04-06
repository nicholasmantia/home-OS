// src/hooks/chores/computeChoreNextDueAt.ts
import type { CollectionBeforeChangeHook } from 'payload'

const addDays = (dateString: string, days: number): string => {
  const date = new Date(dateString)
  date.setDate(date.getDate() + days)
  return date.toISOString()
}

const FREQUENCY_DAYS: Record<string, number> = {
  daily: 1,
  weekly: 7,
  monthly: 30,
}

export const computeChoreNextDueAt: CollectionBeforeChangeHook = async ({ data }) => {
  const lastCompletedAt = data.lastCompletedAt
  const frequencyType = data?.frequency?.type
  const everyNDays = data?.frequency?.everyNDays

  if (!lastCompletedAt || !frequencyType) return data

  if (frequencyType === 'one-time') {
    data.nextDueAt = null
    return data
  }

  const days = FREQUENCY_DAYS[frequencyType]
  if (days !== undefined) {
    data.nextDueAt = addDays(lastCompletedAt, days)
    return data
  }

  if (frequencyType === 'custom-days' && everyNDays) {
    data.nextDueAt = addDays(lastCompletedAt, everyNDays)
  }

  return data
}
