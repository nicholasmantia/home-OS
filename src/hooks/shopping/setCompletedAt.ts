// src/hooks/shopping/setCompletedAt.ts
import type { CollectionBeforeChangeHook } from 'payload'

export const setCompletedAt: CollectionBeforeChangeHook = async ({ data, originalDoc }) => {
  const becomingCompleted = data.completed === true && !originalDoc?.completed
  const becomingIncomplete = data.completed === false && originalDoc?.completed

  if (becomingCompleted) {
    data.completedAt = new Date().toISOString()
  } else if (becomingIncomplete) {
    data.completedAt = null
  }

  return data
}
