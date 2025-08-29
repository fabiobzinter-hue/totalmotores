const { createClient } = require('@supabase/supabase-js');

// Credenciais do Supabase
const supabaseUrl = 'https://asqojjwcosdksnpvycxp.supabase.co'
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFzcW9qandjb3Nka3NucHZ5Y3hwIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjQ3MzEzMiwiZXhwIjoyMDcyMDQ5MTMyfQ.OZSxF3A-D7O4mmV8de-5x2kmKjNEMwUcgZCoL55JhA0'

// Criar cliente com service key para permissões administrativas
const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)

async function adicionarTabelaClientes() {
  console.log('Adicionando tabela de clientes...')
  
  try {
    // Criar tabela de clientes
    console.log('Criando tabela de clientes...')
    const { error: customersError } = await supabaseAdmin.rpc('exec_sql', { 
      sql: `
        CREATE TABLE IF NOT EXISTS customers (
          id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
          name TEXT NOT NULL,
          email TEXT,
          phone TEXT,
          address TEXT,
          city TEXT,
          state TEXT,
          cpf_cnpj TEXT,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
      ` 
    })
    
    if (customersError) {
      console.log('Erro ao criar tabela de clientes:', customersError)
    } else {
      console.log('✅ Tabela de clientes criada com sucesso')
    }

    // Adicionar coluna customer_id à tabela vehicles se não existir
    console.log('Adicionando relacionamento com clientes na tabela de veículos...')
    const { error: alterError } = await supabaseAdmin.rpc('exec_sql', { 
      sql: `
        ALTER TABLE vehicles 
        ADD COLUMN IF NOT EXISTS customer_id UUID REFERENCES customers(id);
      ` 
    })
    
    if (alterError) {
      console.log('Erro ao adicionar relacionamento com clientes:', alterError)
    } else {
      console.log('✅ Relacionamento com clientes adicionado com sucesso')
    }

    console.log('✅ Tabela de clientes configurada com sucesso!')
  } catch (error) {
    console.error('❌ Erro ao configurar tabela de clientes:', error)
  }
}

// Executar a função
adicionarTabelaClientes()