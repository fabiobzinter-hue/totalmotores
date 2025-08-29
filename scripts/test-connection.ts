import { supabaseAdmin } from '../src/supabaseClient'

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