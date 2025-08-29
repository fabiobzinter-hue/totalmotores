// @ts-ignore
import { supabase } from '../src/supabaseClient'
import { setupDatabase, setupStorage, insertDefaultStatuses } from '../src/services/supabaseSetup'

async function initDatabase() {
  console.log('Iniciando configuração do banco de dados...')
  
  try {
    // Configurar banco de dados
    await setupDatabase()
    
    // Configurar storage
    await setupStorage()
    
    // Inserir status padrão
    await insertDefaultStatuses()
    
    console.log('Configuração concluída com sucesso!')
  } catch (error) {
    console.error('Erro durante a configuração:', error)
  }
}

// Executar a função de inicialização
initDatabase()