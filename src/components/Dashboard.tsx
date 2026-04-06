// src/components/Dashboard.tsx
import React from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'
import './Dashboard.scss'

function formatDate(iso: string | null | undefined): string {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function daysAgo(iso: string): number {
  return Math.floor((Date.now() - new Date(iso).getTime()) / (1000 * 60 * 60 * 24))
}

function daysUntil(iso: string): number {
  return Math.floor((new Date(iso).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
}

export default async function Dashboard() {
  const payload = await getPayload({ config })

  const now = new Date()
  const weekEnd = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)

  const [
    lowStock,
    openShopping,
    maintenanceOverdue,
    maintenanceSoon,
    choresOverdue,
    choresSoon,
    noLocation,
    unassignedChores,
  ] = await Promise.all([
    payload.find({
      collection: 'items',
      where: { or: [{ status: { equals: 'low-stock' } }, { status: { equals: 'out-of-stock' } }] },
      limit: 10,
      depth: 0,
    }),
    payload.count({
      collection: 'shopping-list',
      where: { completed: { equals: false } },
    }),
    payload.find({
      collection: 'maintenance-tasks',
      where: { nextDueAt: { less_than: now.toISOString() } },
      limit: 10,
      depth: 0,
    }),
    payload.find({
      collection: 'maintenance-tasks',
      where: {
        and: [
          { nextDueAt: { greater_than_equal: now.toISOString() } },
          { nextDueAt: { less_than_equal: weekEnd.toISOString() } },
        ],
      },
      limit: 10,
      depth: 0,
    }),
    payload.find({
      collection: 'chores',
      where: {
        and: [{ status: { equals: 'active' } }, { nextDueAt: { less_than: now.toISOString() } }],
      },
      limit: 10,
      depth: 0,
    }),
    payload.find({
      collection: 'chores',
      where: {
        and: [
          { status: { equals: 'active' } },
          { nextDueAt: { greater_than_equal: now.toISOString() } },
          { nextDueAt: { less_than_equal: weekEnd.toISOString() } },
        ],
      },
      limit: 10,
      depth: 0,
    }),
    payload.count({
      collection: 'items',
      where: { location: { exists: false } },
    }),
    payload.count({
      collection: 'chores',
      where: {
        and: [{ status: { equals: 'active' } }, { assignedTo: { exists: false } }],
      },
    }),
  ])

  return (
    <div className="dashboard-home">
      <h1 className="dashboard-home__title">Home Dashboard</h1>
      <div className="dashboard-grid">
        {/* Stock Alerts */}
        <div className="widget">
          <h3>
            <a href="/admin/collections/items?where[or][0][status][equals]=low-stock&where[or][1][status][equals]=out-of-stock">
              Stock Alerts
            </a>
            <span className={`badge ${lowStock.totalDocs === 0 ? 'badge--ok' : 'badge--error'}`}>
              {lowStock.totalDocs}
            </span>
          </h3>
          {lowStock.docs.length === 0 ? (
            <p className="empty">All items in stock</p>
          ) : (
            <ul className="item-list">
              {lowStock.docs.map((item) => (
                <li key={item.id}>
                  <a href={`/admin/collections/items/${item.id}`}>{item.name}</a>
                  <span
                    className={`pill ${item.status === 'out-of-stock' ? 'pill--error' : 'pill--warn'}`}
                  >
                    {item.status === 'out-of-stock' ? 'out' : 'low'}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Open Shopping List */}
        <div className="widget">
          <h3>
            <a href="/admin/collections/shopping-list?where[completed][equals]=false">
              Open Shopping List
            </a>
            <span className={`badge ${openShopping.totalDocs === 0 ? 'badge--ok' : 'badge--warn'}`}>
              {openShopping.totalDocs}
            </span>
          </h3>
          <p className="empty">
            {openShopping.totalDocs === 0
              ? 'Nothing to buy'
              : `${openShopping.totalDocs} item${openShopping.totalDocs !== 1 ? 's' : ''} to buy`}
          </p>
        </div>

        {/* Overdue Maintenance */}
        <div className="widget">
          <h3>
            <a href="/admin/collections/maintenance-tasks">Overdue Maintenance</a>
            <span
              className={`badge ${maintenanceOverdue.totalDocs === 0 ? 'badge--ok' : 'badge--error'}`}
            >
              {maintenanceOverdue.totalDocs}
            </span>
          </h3>
          {maintenanceOverdue.docs.length === 0 ? (
            <p className="empty">Nothing overdue</p>
          ) : (
            <ul className="item-list">
              {maintenanceOverdue.docs.map((task) => (
                <li key={task.id}>
                  <a href={`/admin/collections/maintenance-tasks/${task.id}`}>{task.title}</a>
                  <span className="label label--overdue">
                    {daysAgo(task.nextDueAt as string)}d ago
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Maintenance This Week */}
        <div className="widget">
          <h3>
            <a href="/admin/collections/maintenance-tasks">Maintenance This Week</a>
            <span
              className={`badge ${maintenanceSoon.totalDocs === 0 ? 'badge--ok' : 'badge--info'}`}
            >
              {maintenanceSoon.totalDocs}
            </span>
          </h3>
          {maintenanceSoon.docs.length === 0 ? (
            <p className="empty">Nothing due this week</p>
          ) : (
            <ul className="item-list">
              {maintenanceSoon.docs.map((task) => (
                <li key={task.id}>
                  <a href={`/admin/collections/maintenance-tasks/${task.id}`}>{task.title}</a>
                  <span className="label">
                    {daysUntil(task.nextDueAt as string) === 0
                      ? 'today'
                      : `in ${daysUntil(task.nextDueAt as string)}d`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Overdue Chores */}
        <div className="widget">
          <h3>
            <a href="/admin/collections/chores">Overdue Chores</a>
            <span
              className={`badge ${choresOverdue.totalDocs === 0 ? 'badge--ok' : 'badge--error'}`}
            >
              {choresOverdue.totalDocs}
            </span>
          </h3>
          {choresOverdue.docs.length === 0 ? (
            <p className="empty">Nothing overdue</p>
          ) : (
            <ul className="item-list">
              {choresOverdue.docs.map((chore) => (
                <li key={chore.id}>
                  <a href={`/admin/collections/chores/${chore.id}`}>{chore.title}</a>
                  <span className="label label--overdue">
                    {daysAgo(chore.nextDueAt as string)}d ago
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Chores This Week */}
        <div className="widget">
          <h3>
            <a href="/admin/collections/chores">Chores This Week</a>
            <span className={`badge ${choresSoon.totalDocs === 0 ? 'badge--ok' : 'badge--info'}`}>
              {choresSoon.totalDocs}
            </span>
          </h3>
          {choresSoon.docs.length === 0 ? (
            <p className="empty">Nothing due this week</p>
          ) : (
            <ul className="item-list">
              {choresSoon.docs.map((chore) => (
                <li key={chore.id}>
                  <a href={`/admin/collections/chores/${chore.id}`}>{chore.title}</a>
                  <span className="label">
                    {daysUntil(chore.nextDueAt as string) === 0
                      ? 'today'
                      : `in ${daysUntil(chore.nextDueAt as string)}d`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Data Hygiene */}
        <div className="widget">
          <h3>Data Hygiene</h3>
          <ul className="item-list">
            <li>
              <a href="/admin/collections/items?where[location][exists]=false">
                Items with no location
              </a>
              <span className={`badge ${noLocation.totalDocs === 0 ? 'badge--ok' : 'badge--warn'}`}>
                {noLocation.totalDocs}
              </span>
            </li>
            <li>
              <a href="/admin/collections/chores?where[status][equals]=active&where[assignedTo][exists]=false">
                Unassigned active chores
              </a>
              <span
                className={`badge ${unassignedChores.totalDocs === 0 ? 'badge--ok' : 'badge--warn'}`}
              >
                {unassignedChores.totalDocs}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
