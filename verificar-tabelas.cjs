const { createClient } = require('@supabase/supabase-js');

// Credenciais do Supabase
const supabaseUrl = 'https://asqojjwcosdksnpvycxp.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFzcW9qandjb3Nka3NucHZ5Y3hwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY0NzMxMzIsImV4cCI6MjA3MjA0OTEzMn0.n_sbBCuSqKaIw4xasgduY0coeeXZsH9qhVQuX-dLEf0'

// Criar cliente com chave anônima para testes
const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function verificarTabelas() {
  console.log('Verificando se as tabelas foram criadas...')
  
  try {
    // Verificar tabela vehicles
    console.log('\n1. Verificando tabela vehicles...')
    const { data: vehiclesData, error: vehiclesError } = await supabase
      .from('vehicles')
      .select('*')
      .limit(1)
    
    if (vehiclesError) {
      console.log('❌ Tabela vehicles não encontrada ou erro:', vehiclesError.message)
    } else {
      console.log('✅ Tabela vehicles encontrada')
    }

    // Verificar tabela service_status
    console.log('\n2. Verificando tabela service_status...')
    const { data: statusData, error: statusError } = await supabase
      .from('service_status')
      .select('*')
      .limit(1)
    
    if (statusError) {
      console.log('❌ Tabela service_status não encontrada ou erro:', statusError.message)
    } else {
      console.log('✅ Tabela service_status encontrada')
      
      // Verificar dados na tabela service_status
      const { data: statusRecords, error: statusRecordsError } = await supabase
        .from('service_status')
        .select('*')
      
      if (statusRecordsError) {
        console.log('❌ Erro ao buscar registros em service_status:', statusRecordsError.message)
      } else {
        console.log(`✅ ${statusRecords.length} registros encontrados em service_status`)
        if (statusRecords.length > 0) {
          console.log('Registros encontrados:')
          statusRecords.forEach(record => {
            console.log(`  - ${record.id}: ${record.name}`)
          })
        }
      }
    }

    // Verificar tabela service_processes
    console.log('\n3. Verificando tabela service_processes...')
    const { data: processesData, error: processesError } = await supabase
      .from('service_processes')
      .select('*')
      .limit(1)
    
    if (processesError) {
      console.log('❌ Tabela service_processes não encontrada ou erro:', processesError.message)
    } else {
      console.log('✅ Tabela service_processes encontrada')
    }

    // Verificar tabela service_images
    console.log('\n4. Verificando tabela service_images...')
    const { data: imagesData, error: imagesError } = await supabase
      .from('service_images')
      .select('*')
      .limit(1)
    
    if (imagesError) {
      console.log('❌ Tabela service_images não encontrada ou erro:', imagesError.message)
    } else {
      console.log('✅ Tabela service_images encontrada')
    }

    // Verificar bucket de storage
    console.log('\n5. Verificando bucket de storage...')
    const { data: buckets, error: bucketsError } = await supabase.storage.listBuckets()
    
    if (bucketsError) {
      console.log('❌ Erro ao listar buckets:', bucketsError.message)
    } else {
      const serviceImagesBucket = buckets.find(bucket => bucket.name === 'service-images')
      if (serviceImagesBucket) {
        console.log('✅ Bucket service-images encontrado')
      } else {
        console.log('❌ Bucket service-images não encontrado')
      }
    }

    console.log('\n✅ Verificação concluída!')
  } catch (error) {
    console.error('❌ Erro durante a verificação:', error.message)
  }
}

// Executar a função de verificação
verificarTabelas()