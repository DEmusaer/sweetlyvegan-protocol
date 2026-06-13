import { createCrudHelpers } from '../lib/supabase'

const initialLoads = [
  { id: 'SV-2401', shipper: 'Oatly UK Ltd', pickup: 'Mansfield, NG18', dropoff: 'London, E1', quote: 150, cost: 100, margin: 50, status: 'active' },
  { id: 'SV-2402', shipper: 'Beyond Meat Europe', pickup: 'Leicester, LE1', dropoff: 'Birmingham, B1', quote: 220, cost: 160, margin: 60, status: 'active' },
  { id: 'SV-2403', shipper: 'Plenish Drinks', pickup: 'Norwich, NR1', dropoff: 'Manchester, M1', quote: 310, cost: 220, margin: 90, status: 'completed' },
  { id: 'SV-2404', shipper: 'THIS! Foods', pickup: 'Nottingham, NG7', dropoff: 'Sheffield, S1', quote: 95, cost: 70, margin: 25, status: 'active' },
]

export function calcMargin(quote, cost) {
  return Math.round((Number(quote) - Number(cost)) * 100) / 100
}

const loadsApi = createCrudHelpers('loads', {
  fieldMap: {
    shipper: 'shipper_name',
    pickup: 'pickup_location',
    dropoff: 'dropoff_location',
    quote: 'customer_quote',
    cost: 'carrier_cost',
    status: 'status',
  },
  seedData: initialLoads,
})

export async function listLoads() {
  return loadsApi.list()
}

export async function createLoad(load) {
  const margin = calcMargin(load.quote, load.cost)
  return loadsApi.create({ ...load, margin, status: 'active' })
}

export async function updateLoad(id, updates) {
  const margin = calcMargin(updates.quote ?? 0, updates.cost ?? 0)
  return loadsApi.update(id, { ...updates, margin })
}

export async function removeLoad(id) {
  return loadsApi.remove(id)
}