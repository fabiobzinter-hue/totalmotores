# Instruções para Configuração do Banco de Dados no Supabase

## Passo 1: Acesse o Painel do Supabase

1. Acesse [https://app.supabase.com](https://app.supabase.com)
2. Faça login com suas credenciais
3. Selecione seu projeto "asqojjwcosdksnpvycxp"

## Passo 2: Criar as Tabelas Necessárias

### Tabela `vehicles` (Veículos)

1. No painel esquerdo, clique em "Table Editor"
2. Clique em "New Table"
3. Nome da tabela: `vehicles`
4. Defina os campos:

| Nome do Campo | Tipo | Obrigatório | Chave Primária | Outras Configurações |
|---------------|------|-------------|----------------|----------------------|
| id | UUID | Sim | Sim | Default: gen_random_uuid() |
| brand | Text | Sim | Não | - |
| model | Text | Sim | Não | - |
| year | Integer | Sim | Não | - |
| engine_type | Text | Sim | Não | - |
| symptoms | Text | Não | Não | - |
| created_at | Timestamp with time zone | Sim | Não | Default: now() |

### Tabela `service_status` (Status de Serviço)

1. No painel esquerdo, clique em "Table Editor"
2. Clique em "New Table"
3. Nome da tabela: `service_status`
4. Defina os campos:

| Nome do Campo | Tipo | Obrigatório | Chave Primária | Outras Configurações |
|---------------|------|-------------|----------------|----------------------|
| id | Text | Sim | Sim | - |
| name | Text | Sim | Não | - |
| description | Text | Não | Não | - |
| order | Integer | Sim | Não | - |

### Tabela `service_processes` (Processos de Serviço)

1. No painel esquerdo, clique em "Table Editor"
2. Clique em "New Table"
3. Nome da tabela: `service_processes`
4. Defina os campos:

| Nome do Campo | Tipo | Obrigatório | Chave Primária | Outras Configurações |
|---------------|------|-------------|----------------|----------------------|
| id | UUID | Sim | Sim | Default: gen_random_uuid() |
| vehicle_id | UUID | Não | Não | Foreign Key: vehicles.id |
| status | Text | Não | Não | Foreign Key: service_status.id |
| description | Text | Não | Não | - |
| created_at | Timestamp with time zone | Sim | Não | Default: now() |
| updated_at | Timestamp with time zone | Sim | Não | Default: now() |

### Tabela `service_images` (Imagens de Serviço)

1. No painel esquerdo, clique em "Table Editor"
2. Clique em "New Table"
3. Nome da tabela: `service_images`
4. Defina os campos:

| Nome do Campo | Tipo | Obrigatório | Chave Primária | Outras Configurações |
|---------------|------|-------------|----------------|----------------------|
| id | UUID | Sim | Sim | Default: gen_random_uuid() |
| service_id | UUID | Sim | Não | Foreign Key: service_processes.id |
| image_url | Text | Sim | Não | - |
| description | Text | Não | Não | - |
| created_at | Timestamp with time zone | Sim | Não | Default: now() |

## Passo 3: Inserir os Status Padrão

Após criar as tabelas, insira os seguintes registros na tabela `service_status`:

1. Clique na tabela `service_status` no editor
2. Clique em "Insert row" e adicione os seguintes registros:

| id | name | description | order |
|----|------|-------------|-------|
| desmontagem | Desmontagem | Etapa de desmontagem do motor | 1 |
| avaliacao | Avaliação de peças | Avaliação das peças do motor | 2 |
| compra | Compra de componentes | Compra de componentes necessários | 3 |
| montagem | Montagem | Etapa de montagem do motor | 4 |
| finalizacao | Finalização | Etapa final do processo | 5 |

## Passo 4: Configurar o Storage

1. No painel esquerdo, clique em "Storage"
2. Verifique se o bucket `service-images` já existe
3. Se não existir, clique em "New bucket"
4. Nome do bucket: `service-images`
5. Marque "Public bucket"
6. Clique em "Create bucket"

## Passo 5: Configurar Políticas de Acesso

Para cada tabela, configure as políticas de acesso:

1. No editor de tabelas, clique em uma tabela
2. Vá para a aba "Policies"
3. Habilite "Enable read access for all users"
4. Habilite "Enable insert access for all users"
5. Repita para todas as tabelas

## Credenciais do Projeto

- **URL do Projeto**: https://asqojjwcosdksnpvycxp.supabase.co
- **Chave Anônima**: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFzcW9qandjb3Nka3NucHZ5Y3hwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY0NzMxMzIsImV4cCI6MjA3MjA0OTEzMn0.n_sbBCuSqKaIw4xasgduY0coeeXZsH9qhVQuX-dLEf0
- **Chave de Serviço**: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFzcW9qandjb3Nka3NucHZ5Y3hwIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjQ3MzEzMiwiZXhwIjoyMDcyMDQ5MTMyfQ.OZSxF3A-D7O4mmV8de-5x2kmKjNEMwUcgZCoL55JhA0

## Testando a Conexão

Após configurar todas as tabelas, execute o seguinte comando no terminal:

```bash
node test-connection.js
```

Se tudo estiver configurado corretamente, você verá a mensagem "Conexão bem-sucedida!".