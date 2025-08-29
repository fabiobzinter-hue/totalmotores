import { supabaseAdmin as supabase } from '../supabaseClient'

// Função para criar todas as tabelas necessárias
export const setupDatabase = async () => {
  try {
    console.log('Criando tabelas...')
    
    // Criar tabela de veículos
    const { error: vehiclesError } = await supabase.rpc('exec_sql', { 
      sql: `
        CREATE TABLE IF NOT EXISTS vehicles (
          id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
          brand TEXT NOT NULL,
          model TEXT NOT NULL,
          year INTEGER NOT NULL,
          engine_type TEXT NOT NULL,
          symptoms TEXT,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
      ` 
    })
    
    if (vehiclesError) {
      console.log('Erro ao criar tabela de veículos:', vehiclesError)
    } else {
      console.log('Tabela de veículos criada com sucesso')
    }

    // Criar tabela de status de serviço
    const { error: statusError } = await supabase.rpc('exec_sql', { 
      sql: `
        CREATE TABLE IF NOT EXISTS service_status (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          description TEXT,
          "order" INTEGER NOT NULL
        );
      ` 
    })
    
    if (statusError) {
      console.log('Erro ao criar tabela de status de serviço:', statusError)
    } else {
      console.log('Tabela de status de serviço criada com sucesso')
    }

    // Criar tabela de processos de serviço
    const { error: processesError } = await supabase.rpc('exec_sql', { 
      sql: `
        CREATE TABLE IF NOT EXISTS service_processes (
          id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
          vehicle_id UUID REFERENCES vehicles(id),
          status TEXT REFERENCES service_status(id),
          description TEXT,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
      ` 
    })
    
    if (processesError) {
      console.log('Erro ao criar tabela de processos de serviço:', processesError)
    } else {
      console.log('Tabela de processos de serviço criada com sucesso')
    }

    // Criar tabela de imagens de serviço
    const { error: imagesError } = await supabase.rpc('exec_sql', { 
      sql: `
        CREATE TABLE IF NOT EXISTS service_images (
          id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
          service_id UUID REFERENCES service_processes(id),
          image_url TEXT NOT NULL,
          description TEXT,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
      ` 
    })
    
    if (imagesError) {
      console.log('Erro ao criar tabela de imagens de serviço:', imagesError)
    } else {
      console.log('Tabela de imagens de serviço criada com sucesso')
    }

    // Inserir status padrão se não existirem
    await insertDefaultStatuses()

    console.log('Setup do banco de dados concluído')
  } catch (error) {
    console.error('Erro ao configurar o banco de dados:', error)
  }
}

// Função para inserir status padrão
export const insertDefaultStatuses = async () => {
  try {
    const { data: existingStatuses, error: fetchError } = await supabase
      .from('service_status')
      .select('*')

    if (fetchError) {
      console.error('Erro ao buscar status existentes:', fetchError)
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

// Função para criar storage bucket para imagens
export const setupStorage = async () => {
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