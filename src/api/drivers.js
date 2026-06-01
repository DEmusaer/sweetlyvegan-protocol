import { createCrudHelpers } from '../lib/supabase'

const driversApi = createCrudHelpers('drivers', [])

export async function fetchDrivers() {
  return driversApi.list()
}

export async function createDriver(driverData) {
  return driversApi.insert({
    name: driverData.name,
    phone: driverData.phone,
    email: driverData.email || '',
    vehicle_type: driverData.vehicle_type || driverData.type || driverData.vehicle,
    vehicle_reg: driverData.vehicle_reg || '',
    adr_status: (driverData.adr_status === 'Yes' || driverData.adr === true) ? 'Yes' : 'No',
    available: driverData.available !== undefined ? driverData.available : true,
    notes: driverData.notes || '',
  })
}

export async function toggleDriverAvailability(id, available) {
  return driversApi.update(id, { available })
}