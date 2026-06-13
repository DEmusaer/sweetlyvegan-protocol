import { createCrudHelpers } from '../lib/supabase'

const initialTanks = [
  { id: 1, name: 'Tank A — Biodiesel', level: 78, capacity: 10000, unit: 'L', autoDispatch: false, status: 'safe' },
  { id: 2, name: 'Tank B — HVO (Hydrotreated)', level: 42, capacity: 8000, unit: 'L', autoDispatch: false, status: 'warning' },
  { id: 3, name: 'Tank C — Standard Diesel', level: 91, capacity: 15000, unit: 'L', autoDispatch: true, status: 'safe' },
  { id: 4, name: 'Tank D — AdBlue', level: 15, capacity: 2000, unit: 'L', autoDispatch: false, status: 'critical' },
  { id: 5, name: 'Tank E — Recycled Veg Oil', level: 63, capacity: 5000, unit: 'L', autoDispatch: true, status: 'safe' },
]

const tanksApi = createCrudHelpers('fuel_tanks', {
  fieldMap: {
    name: 'tank_name',
    level: 'fuel_level_pct',
    capacity: 'capacity_litres',
    autoDispatch: 'auto_dispatch',
    status: 'status',
  },
  seedData: initialTanks,
})

export async function listTanks() {
  return tanksApi.list()
}

export async function updateTank(id, updates) {
  // Auto-set status based on level
  const level = updates.level ?? 0
  const status = level > 50 ? 'safe' : level > 20 ? 'warning' : 'critical'
  return tanksApi.update(id, { ...updates, status })
}

export async function toggleAutoDispatch(id, current) {
  return tanksApi.update(id, { autoDispatch: !current })
}