import { createCrudHelpers } from '../lib/supabase'

const initialDrivers = [
  { id: 1, name: 'Dave Simmons', phone: '07700 123456', vehicle: 'Mercedes Sprinter LWB', type: '3.5t Van', adr: true, available: true },
  { id: 2, name: 'Sarah Khan', phone: '07700 654321', vehicle: 'Ford Transit 350', type: '3.5t Van', adr: false, available: true },
  { id: 3, name: "Mike O'Brien", phone: '07700 789012', vehicle: 'MAN TGS 18.240', type: '7.5t Truck', adr: true, available: false },
  { id: 4, name: 'Emma Watson', phone: '07700 345678', vehicle: 'Iveco Daily 35C', type: '3.5t Van', adr: false, available: true },
  { id: 5, name: 'James Carter', phone: '07700 901234', vehicle: 'DAF LF 260', type: '12t Truck', adr: true, available: true },
]

const driversApi = createCrudHelpers('drivers', {
  fieldMap: {
    name: 'driver_name',
    phone: 'contact_phone',
    vehicle: 'vehicle_reg',
    type: 'vehicle_type',
    adr: 'adr_certified',
    available: 'is_available',
  },
  seedData: initialDrivers,
})

export async function listDrivers() {
  return driversApi.list()
}

export async function createDriver(driver) {
  return driversApi.create({ ...driver, available: true })
}

export async function updateDriver(id, updates) {
  return driversApi.update(id, updates)
}

export async function removeDriver(id) {
  return driversApi.remove(id)
}