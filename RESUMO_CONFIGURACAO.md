# Resumo da Configuração do Sistema Totalmotores

## Status da Configuração

✅ **Todas as tabelas foram criadas com sucesso!**
✅ **Bucket de storage configurado!**
✅ **Status padrão inseridos!**
✅ **Tabela de clientes adicionada!**

## Tabelas Criadas

1. **customers** - Armazena informações sobre os clientes
2. **vehicles** - Armazena informações sobre os veículos
3. **service_status** - Define os status possíveis para os processos de serviço
4. **service_processes** - Registra os processos de serviço em andamento
5. **service_images** - Armazena as URLs das imagens associadas aos serviços

## Estrutura das Tabelas

### customers
- id (UUID)
- name (TEXT)
- email (TEXT)
- phone (TEXT)
- address (TEXT)
- city (TEXT)
- state (TEXT)
- cpf_cnpj (TEXT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

### vehicles
- id (UUID)
- brand (TEXT)
- model (TEXT)
- year (INTEGER)
- engine_type (TEXT)
- symptoms (TEXT)
- customer_id (UUID) - Referencia customers.id
- created_at (TIMESTAMP)

### service_status
- id (TEXT)
- name (TEXT)
- description (TEXT)
- order (INTEGER)

### service_processes
- id (UUID)
- vehicle_id (UUID) - Referencia vehicles.id
- status (TEXT) - Referencia service_status.id
- description (TEXT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

### service_images
- id (UUID)
- service_id (UUID) - Referencia service_processes.id
- image_url (TEXT)
- description (TEXT)
- created_at (TIMESTAMP)

## Status Padrão

1. **desmontagem** - Desmontagem (Etapa de desmontagem do motor)
2. **avaliacao** - Avaliação de peças (Avaliação das peças do motor)
3. **compra** - Compra de componentes (Compra de componentes necessários)
4. **montagem** - Montagem (Etapa de montagem do motor)
5. **finalizacao** - Finalização (Etapa final do processo)

## Storage

- **Bucket**: service-images
- **Tipo**: Público
- **Limite de tamanho**: 5MB por arquivo
- **Tipos permitidos**: Imagens (image/*)

## Novas Funcionalidades

### Gestão de Clientes
- Adicionado novo módulo para gerenciamento de clientes
- Relacionamento entre veículos e clientes
- Interface para adicionar, editar e excluir clientes

### Melhorias no Gerenciamento de Veículos
- Integração com clientes
- Seleção de cliente ao cadastrar veículo
- Exibição do nome do cliente na listagem de veículos

## Credenciais do Supabase

- **URL do Projeto**: https://asqojjwcosdksnpvycxp.supabase.co
- **Chave Anônima**: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFzcW9qandjb3Nka3NucHZ5Y3hwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY0NzMxMzIsImV4cCI6MjA3MjA0OTEzMn0.n_sbBCuSqKaIw4xasgduY0coeeXZsH9qhVQuX-dLEf0
- **Chave de Serviço**: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFzcW9qandjb3Nka3NucHZ5Y3hwIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjQ3MzEzMiwiZXhwIjoyMDcyMDQ5MTMyfQ.OZSxF3A-D7O4mmV8de-5x2kmKjNEMwUcgZCoL55JhA0

## Próximos Passos

1. **Testar a aplicação**: Execute `npm run dev` para iniciar o servidor de desenvolvimento
2. **Verificar funcionalidades**: Teste todas as funcionalidades do Kanban e upload de imagens
3. **Adicionar dados de teste**: Insira alguns clientes, veículos e processos de serviço para testar
4. **Personalizar a interface**: Adapte as cores e layout conforme a identidade visual da Totalmotores

## Arquivos Importantes

- **CREATE_TABLES.sql** - Scripts SQL para recriar as tabelas
- **ADICIONAR_CLIENTES.sql** - Script SQL para adicionar a tabela de clientes
- **SCRIPT_SUPABASE.md** - Instruções para executar scripts no painel do Supabase
- **INSTRUCOES_SUPABASE.md** - Instruções detalhadas para configuração manual
- **verificar-tabelas.cjs** - Script para verificar se as tabelas foram criadas
- **criar-bucket.cjs** - Script para criar o bucket de storage

## Suporte

Se encontrar algum problema com a configuração, execute o script de verificação:

```bash
node verificar-tabelas.cjs
```

Se precisar recriar o bucket:

```bash
node criar-bucket.cjs
```