import { createCrudHelpers } from '../lib/supabase'

const tanksApi = createCrudHelpers('fuel_tanks', [])

export async function fetchTanks() {
  return tanksApi.list()
}

export async function updateTankLevel(id, level) {
  const status = level > 50 ? 'safe' : level > 20 ? 'warning' : 'critical'
  return tanksApi.update(id, { fuel_level: level, status })
}

export async function toggleAutoDispatch(id, autoDispatch) {
  return tanksApi.update(id, { auto_dispatch: autoDispatch })
}