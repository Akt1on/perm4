import { createClient, SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const supabase: SupabaseClient | null = supabaseUrl && supabaseKey
  ? createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      }
    })
  : null

export type Lead = {
  id?: string
  name: string
  phone: string
  service: string
  details: string
  status?: string
  created_at?: string
}

export type Review = {
  id?: string
  author: string
  company: string
  text: string
  rating: number
  review_date: string
  active: boolean
}

export type PortfolioItem = {
  id?: string
  title: string
  category: string
  year: string
  area: string
  image_url: string
  sort_order: number
}
