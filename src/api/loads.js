import { createCrudHelpers } from '../lib/supabase'

const loadsApi = createCrudHelpers('loads', [])

export async function fetchLoads() {
  return loadsApi.list()
}

export async function createLoad(loadData) {
  const record = {
    shipper_name: loadData.shipper_name || loadData.shipper,
    pickup: loadData.pickup,
    dropoff: loadData.dropoff,
    customer_quote: parseFloat(loadData.customer_quote || loadData.quote) || 0,
    carrier_cost: parseFloat(loadData.carrier_cost || loadData.cost) || 0,
    status: loadData.status || 'active',
    description: loadData.description || '',
  }
  return loadsApi.insert(record)
}

export async function updateLoadStatus(id, status) {
  return loadsApi.update(id, { status })
}

export async function deleteLoad(id) {
  return loadsApi.remove(id)
}

export function calcMargin(load) {
  return (parseFloat(load.customer_quote) || 0) - (parseFloat(load.carrier_cost) || 0)
}