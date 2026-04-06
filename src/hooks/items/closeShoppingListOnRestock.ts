// src/hooks/items/closeShoppingListOnRestock.ts
import type { CollectionAfterChangeHook } from 'payload'

export const closeShoppingListOnRestock: CollectionAfterChangeHook = async ({
  doc,
  req,
  previousDoc,
}) => {
  const becameInStock =
    doc.status === 'in-stock' &&
    (previousDoc?.status === 'low-stock' || previousDoc?.status === 'out-of-stock')

  if (!becameInStock) return doc

  const existing = await req.payload.find({
    collection: 'shopping-list',
    where: {
      and: [{ linkedItem: { equals: doc.id } }, { completed: { equals: false } }],
    },
    limit: 100,
    req,
  })

  await Promise.all(
    existing.docs.map((entry) =>
      req.payload.update({
        collection: 'shopping-list',
        id: entry.id,
        data: { completed: true },
        req,
      }),
    ),
  )

  return doc
}
