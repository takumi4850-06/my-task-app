import { createClient } from '@supabase/supabase-js'

// 直接書かずに、環境変数（隠し場所）から読み込む
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://xmwzjwkmjvhnmlabyres.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)