import { createCrudHelpers } from '../lib/supabase'

const tendersApi = createCrudHelpers('tenders', [])

export async function fetchTenders() {
  return tendersApi.list()
}

export async function createTender(tenderData) {
  return tendersApi.insert({
    title: tenderData.title,
    source: tenderData.source || tenderData.portal,
    url: tenderData.url || '',
    deadline: tenderData.deadline,
    value_estimate: tenderData.value_estimate || tenderData.value || '',
    status: tenderData.status || 'Open',
    notes: tenderData.notes || '',
  })
}

export async function updateTenderStatus(id, status) {
  return tendersApi.update(id, { status })
}