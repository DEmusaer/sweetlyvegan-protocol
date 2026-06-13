/**
 * Supabase client with graceful fallback to local state.
 * App works without Supabase configured — all calls fall back gracefully.
 */

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || ''
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

let supabaseClient = null

export async function getSupabase() {
  if (supabaseClient) return supabaseClient
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return null
  try {
    const { createClient } = await import('@supabase/supabase-js')
    supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    return supabaseClient
  } catch {
    return null
  }
}

export function isConfigured() {
  return !!(SUPABASE_URL && SUPABASE_ANON_KEY)
}

/**
 * Creates CRUD helpers for a given table, with optional field mapping.
 * Falls back to local state if Supabase is not configured.
 */
export function createCrudHelpers(tableName, { fieldMap = {}, seedData = [] } = {}) {
  const toDb = (data) => {
    const db = {}
    for (const [frontend, backend] of Object.entries(fieldMap)) {
      if (data[frontend] !== undefined) db[backend] = data[frontend]
    }
    return db
  }

  const fromDb = (data) => {
    const front = {}
    for (const [frontend, backend] of Object.entries(fieldMap)) {
      if (data[backend] !== undefined) front[frontend] = data[backend]
    }
    return { ...data, ...front }
  }

  let localData = [...seedData]
  let localIdCounter = seedData.length + 1

  function localGetId() {
    return `${tableName.slice(0, 2).toUpperCase()}-${String(localIdCounter++).padStart(4, '0')}`
  }

  return {
    async list() {
      const sb = await getSupabase()
      if (!sb) return [...localData]
      const { data, error } = await sb.from(tableName).select('*').order('created_at', { ascending: false })
      if (error) return [...localData]
      return (data || []).map(fromDb)
    },

    async create(item) {
      const sb = await getSupabase()
      if (!sb) {
        const newItem = { ...item, id: localGetId(), created_at: new Date().toISOString() }
        localData.unshift(newItem)
        return newItem
      }
      const { data, error } = await sb.from(tableName).insert(toDb(item)).select().single()
      if (error) return null
      return fromDb(data)
    },

    async update(id, updates) {
      const sb = await getSupabase()
      if (!sb) {
        localData = localData.map(d => d.id === id ? { ...d, ...updates } : d)
        return localData.find(d => d.id === id)
      }
      const { data, error } = await sb.from(tableName).update(toDb(updates)).eq('id', id).select().single()
      if (error) return null
      return fromDb(data)
    },

    async remove(id) {
      const sb = await getSupabase()
      if (!sb) {
        localData = localData.filter(d => d.id !== id)
        return true
      }
      const { error } = await sb.from(tableName).delete().eq('id', id)
      return !error
    },
  }
}