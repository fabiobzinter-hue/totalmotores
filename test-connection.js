const { createClient } = require('@supabase/supabase-js');

// Credenciais do Supabase
const supabaseUrl = 'https://asqojjwcosdksnpvycxp.supabase.co'
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFzcW9qandjb3Nka3NucHZ5Y3hwIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjQ3MzEzMiwiZXhwIjoyMDcyMDQ5MTMyfQ.OZSxF3A-D7O4mmV8de-5x2kmKjNEMwUcgZCoL55JhA0'

// Criar cliente com service key para permissões administrativas
const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)

async function testConnection() {
  console.log('Testando conexão com o Supabase...')
  
  try {
    // Testar conexão básica
    const { data, error } = await supabaseAdmin
      .from('service_status')
      .select('count()')
    
    if (error) {
      console.log('Erro na conexão:', error)
    } else {
      console.log('Conexão bem-sucedida!')
      console.log('Dados retornados:', data)
    }
  } catch (error) {
    console.error('Erro durante o teste:', error)
  }
}

testConnection()