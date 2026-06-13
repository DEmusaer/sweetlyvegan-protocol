import { createCrudHelpers } from '../lib/supabase'

const initialTenders = [
  { id: 1, title: 'Nottinghamshire County Council — School Meals Delivery', portal: 'East Midlands Tenders', url: 'https://www.eastmidstenders.org.uk', deadline: '2026-05-15', value: '£120,000', status: 'open', notes: 'Requires food-grade vehicles, allergen segregation' },
  { id: 2, title: 'Vegan Food UK — National Distribution Contract', portal: 'Contracts Finder', url: 'https://www.gov.uk/contracts-finder', deadline: '2026-04-28', value: '£350,000', status: 'open', notes: 'Ambient & chilled, vegan-compliant only' },
  { id: 3, title: 'Leicester City Council — Sustainable Freight', portal: 'East Midlands Tenders', url: 'https://www.eastmidstenders.org.uk', deadline: '2026-06-01', value: '£75,000', status: 'open', notes: 'Low-emission vehicles preferred' },
  { id: 4, title: 'Ocado Group — Regional Haulage', portal: 'TED (Tenders Electronic Daily)', url: 'https://ted.europa.eu', deadline: '2026-03-30', value: '£500,000', status: 'closing', notes: 'FTL, London/Midlands routes' },
  { id: 5, title: 'M&S Food — Vegan Range Logistics', portal: 'Supply Chain UK', url: 'https://www.supplychainuk.com', deadline: '2026-07-10', value: '£200,000', status: 'open', notes: 'Cross-contamination prevention mandatory' },
]

const tendersApi = createCrudHelpers('tenders', {
  fieldMap: {
    title: 'tender_title',
    portal: 'source_portal',
    url: 'source_url',
    deadline: 'submission_deadline',
    value: 'contract_value',
    status: 'status',
    notes: 'notes',
  },
  seedData: initialTenders,
})

export async function listTenders() {
  return tendersApi.list()
}

export async function createTender(tender) {
  return tendersApi.create({ ...tender, status: 'open' })
}

export async function updateTender(id, updates) {
  return tendersApi.update(id, updates)
}

export async function removeTender(id) {
  return tendersApi.remove(id)
}