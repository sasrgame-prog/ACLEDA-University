
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://lpwfchdkebtcmjtsphjq.supabase.co'

const supabaseKey = 'sb_publishable_rRjdVvH-VoxrEWBzWFokgA_24WZ4sOC'

export const supabase = createClient(
    supabaseUrl,
    supabaseKey
)
