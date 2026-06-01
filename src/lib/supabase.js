import { createClient } from '@supabase/supabase-js'

// Get these from your Supabase dashboard:
// Project Settings → API → Project URL & anon public key
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Fallback for development — will work without Supabase configured
const isConfigured = supabaseUrl && supabaseAnonKey

export const supabase = isConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

/**
 * Subscribe to real-time changes on a table (for IoT simulation / live updates)
 * Returns an unsubscribe function. Only works if Supabase is configured.
 * 
 * @param {string} tableName - The table to subscribe to
 * @param {function} callback - Called with (payload) on each change
 * @param {string} event - '*' | 'INSERT' | 'UPDATE' | 'DELETE'
 * @returns {function} unsubscribe
 */
export function subscribeToTable(tableName, callback, event = '*') {
  if (!supabase) {
    console.warn(`[Supabase] Not configured. Cannot subscribe to ${tableName}.`)
    return () => {}
  }

  const channel = supabase
    .channel(`${tableName}-changes`)
    .on(
      'postgres_changes',
      { event, schema: 'public', table: tableName },
      (payload) => callback(payload)
    )
    .subscribe()

  return () => {
    supabase.removeChannel(channel)
  }
}

/**
 * CRUD helpers that gracefully fall back to local state if Supabase isn't configured.
 * The app works immediately without any backend — just add Supabase credentials when ready.
 */
export function createCrudHelpers(tableName, fallbackStorage = null) {
  const inMemory = fallbackStorage || []

  return {
    async list() {
      if (!supabase) return { data: [...inMemory], error: null, isFallback: true }
      const { data, error } = await supabase.from(tableName).select('*').order('created_at', { ascending: false })
      if (error) return { data: [...inMemory], error, isFallback: true }
      return { data, error: null, isFallback: false }
    },

    async insert(record) {
      if (!supabase) {
        const newRecord = { ...record, id: Date.now(), created_at: new Date().toISOString() }
        inMemory.unshift(newRecord)
        return { data: [newRecord], error: null, isFallback: true }
      }
      const { data, error } = await supabase.from(tableName).insert([record]).select()
      if (error) return { data: [record], error, isFallback: true }
      return { data, error: null, isFallback: false }
    },

    async update(id, updates) {
      if (!supabase) {
        const idx = inMemory.findIndex(r => r.id === id)
        if (idx >= 0) {
          inMemory[idx] = { ...inMemory[idx], ...updates }
          return { data: [inMemory[idx]], error: null, isFallback: true }
        }
        return { data: [updates], error: null, isFallback: true }
      }
      const { data, error } = await supabase.from(tableName).update(updates).eq('id', id).select()
      if (error) return { data: [updates], error, isFallback: true }
      return { data, error: null, isFallback: false }
    },

    async remove(id) {
      if (!supabase) {
        const idx = inMemory.findIndex(r => r.id === id)
        if (idx >= 0) inMemory.splice(idx, 1)
        return { data: null, error: null, isFallback: true }
      }
      const { data, error } = await supabase.from(tableName).delete().eq('id', id)
      return { data, error, isFallback: false }
    }
  }
}

export default supabase