const { createClient } = require('@supabase/supabase-js');

// Credenciais do Supabase
const supabaseUrl = 'https://asqojjwcosdksnpvycxp.supabase.co'
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFzcW9qandjb3Nka3NucHZ5Y3hwIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjQ3MzEzMiwiZXhwIjoyMDcyMDQ5MTMyfQ.OZSxF3A-D7O4mmV8de-5x2kmKjNEMwUcgZCoL55JhA0'

// Criar cliente com service key para permissões administrativas
const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)

async function setupDatabase() {
  console.log('Iniciando configuração do banco de dados...')
  
  try {
    // Como não podemos criar tabelas diretamente via API, vamos apenas inserir os dados necessários
    // e instruir o usuário a criar as tabelas manualmente no painel do Supabase
    
    console.log('Inserindo status padrão...')
    await insertDefaultStatuses(supabaseAdmin)

    // Criar bucket para imagens de serviço
    console.log('Criando bucket de imagens...')
    await setupStorage(supabaseAdmin)

    console.log('Configuração concluída com sucesso!')
    console.log('ATENÇÃO: Você precisa criar as tabelas manualmente no painel do Supabase.')
    console.log('As tabelas necessárias são:')
    console.log('1. vehicles')
    console.log('2. service_status')
    console.log('3. service_processes')
    console.log('4. service_images')
  } catch (error) {
    console.error('Erro ao configurar o banco de dados:', error)
  }
}

async function insertDefaultStatuses(supabase) {
  try {
    // Tentar buscar status existentes
    const { data: existingStatuses, error: fetchError } = await supabase
      .from('service_status')
      .select('*')

    // Se houve erro ao buscar, as tabelas ainda não existem
    if (fetchError) {
      console.log('As tabelas ainda não existem no banco de dados.')
      console.log('Por favor, crie as tabelas manualmente no painel do Supabase.')
      return
    }

    // Se não houver status, inserir os padrões
    if (!existingStatuses || existingStatuses.length === 0) {
      const defaultStatuses = [
        { id: 'desmontagem', name: 'Desmontagem', description: 'Etapa de desmontagem do motor', order: 1 },
        { id: 'avaliacao', name: 'Avaliação de peças', description: 'Avaliação das peças do motor', order: 2 },
        { id: 'compra', name: 'Compra de componentes', description: 'Compra de componentes necessários', order: 3 },
        { id: 'montagem', name: 'Montagem', description: 'Etapa de montagem do motor', order: 4 },
        { id: 'finalizacao', name: 'Finalização', description: 'Etapa final do processo', order: 5 }
      ]

      const { error: insertError } = await supabase
        .from('service_status')
        .insert(defaultStatuses)

      if (insertError) {
        console.error('Erro ao inserir status padrão:', insertError)
      } else {
        console.log('Status padrão inseridos com sucesso')
      }
    } else {
      console.log('Status já existem no banco de dados')
    }
  } catch (error) {
    console.error('Erro ao inserir status padrão:', error)
  }
}

async function setupStorage(supabase) {
  try {
    // Criar bucket para imagens de serviço
    const { data, error } = await supabase.storage.createBucket('service-images', {
      public: true,
      fileSizeLimit: 5242880, // 5MB
      allowedMimeTypes: ['image/*']
    })

    if (error) {
      if (error.message.includes('already exists')) {
        console.log('Bucket de imagens já existe')
      } else {
        console.log('Erro ao criar bucket de imagens:', error)
      }
    } else {
      console.log('Bucket de imagens criado com sucesso')
    }
  } catch (error) {
    console.error('Erro ao configurar o storage:', error)
  }
}

// Executar a função de configuração
setupDatabase()