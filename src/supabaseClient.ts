import { createClient } from '@supabase/supabase-js'

// Credenciais do Supabase
const supabaseUrl = 'https://asqojjwcosdksnpvycxp.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFzcW9qandjb3Nka3NucHZ5Y3hwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY0NzMxMzIsImV4cCI6MjA3MjA0OTEzMn0.n_sbBCuSqKaIw4xasgduY0coeeXZsH9qhVQuX-dLEf0'
// Service role key (para operações administrativas)
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFzcW9qandjb3Nka3NucHZ5Y3hwIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjQ3MzEzMiwiZXhwIjoyMDcyMDQ5MTMyfQ.OZSxF3A-D7O4mmV8de-5x2kmKjNEMwUcgZCoL55JhA0'

// Cliente padrão (para operações normais)
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Cliente administrativo (para operações de setup)
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)