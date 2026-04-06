// src/hooks/items/enqueueShoppingList.ts
import type { CollectionAfterChangeHook } from 'payload'

export const enqueueShoppingList: CollectionAfterChangeHook = async ({ doc, req, previousDoc }) => {
  const becameLowOrOut =
    (doc.status === 'low-stock' || doc.status === 'out-of-stock') &&
    previousDoc?.status !== doc.status

  if (!becameLowOrOut) return doc

  const existing = await req.payload.find({
    collection: 'shopping-list',
    where: {
      and: [{ linkedItem: { equals: doc.id } }, { completed: { equals: false } }],
    },
    limit: 1,
    req,
  })

  if (existing.docs.length === 0) {
    await req.payload.create({
      collection: 'shopping-list',
      data: {
        title: doc.name,
        linkedItem: doc.id,
        quantityNeeded: doc.consumableDetails?.reorderQuantity ?? 1,
        reason: doc.status === 'out-of-stock' ? 'out-of-stock' : 'low-stock',
      },
      req,
    })
  }

  return doc
}
