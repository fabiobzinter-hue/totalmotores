const { createClient } = require('@supabase/supabase-js');

// Credenciais do Supabase
const supabaseUrl = 'https://asqojjwcosdksnpvycxp.supabase.co'
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFzcW9qandjb3Nka3NucHZ5Y3hwIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjQ3MzEzMiwiZXhwIjoyMDcyMDQ5MTMyfQ.OZSxF3A-D7O4mmV8de-5x2kmKjNEMwUcgZCoL55JhA0'

// Criar cliente com service key para permissões administrativas
const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)

async function criarBucket() {
  console.log('Criando bucket de imagens...')
  
  try {
    // Criar bucket para imagens de serviço
    const { data, error } = await supabaseAdmin.storage.createBucket('service-images', {
      public: true,
      fileSizeLimit: 5242880, // 5MB
      allowedMimeTypes: ['image/*']
    })

    if (error) {
      if (error.message.includes('already exists')) {
        console.log('✅ Bucket de imagens já existe')
      } else {
        console.log('❌ Erro ao criar bucket de imagens:', error.message)
      }
    } else {
      console.log('✅ Bucket de imagens criado com sucesso')
    }
  } catch (error) {
    console.error('❌ Erro ao criar bucket:', error.message)
  }
}

// Executar a função
criarBucket()