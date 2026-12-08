import type { Profile } from '../types'
import { supabase } from './supabase'

export async function getProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle()

  if (error) throw error
  return data as Profile | null
}

/** A conta logada é a demo pública, protegida contra alterações (migração 003)? */
export async function isReadOnlyDemo(): Promise<boolean> {
  const { data, error } = await supabase.rpc('is_read_only_demo')
  if (error) throw error
  return data === true
}

export async function updateProfileName(userId: string, name: string): Promise<Profile> {
  const { data, error } = await supabase
    .from('profiles')
    .update({ name })
    .eq('id', userId)
    .select()
    .single()

  if (error) throw error
  return data as Profile
}
