# Script para Execução no Supabase

Siga estas instruções para executar o script SQL no painel do Supabase:

## Passo 1: Acesse o Editor SQL

1. Acesse [https://app.supabase.com](https://app.supabase.com)
2. Faça login com suas credenciais
3. Selecione seu projeto "asqojjwcosdksnpvycxp"
4. No menu lateral esquerdo, clique em "SQL Editor"

## Passo 2: Criar as Tabelas

Cole o seguinte SQL no editor:

```sql
-- Tabela de clientes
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

-- Tabela de veículos
CREATE TABLE IF NOT EXISTS vehicles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  year INTEGER NOT NULL,
  engine_type TEXT NOT NULL,
  symptoms TEXT,
  customer_id UUID REFERENCES customers(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de status de serviço
CREATE TABLE IF NOT EXISTS service_status (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  "order" INTEGER NOT NULL
);

-- Tabela de processos de serviço
CREATE TABLE IF NOT EXISTS service_processes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  vehicle_id UUID REFERENCES vehicles(id),
  status TEXT REFERENCES service_status(id),
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de imagens de serviço
CREATE TABLE IF NOT EXISTS service_images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  service_id UUID REFERENCES service_processes(id),
  image_url TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

Clique em "RUN" para executar o script.

## Passo 3: Inserir os Status Padrão

Após criar as tabelas, execute o seguinte SQL para inserir os status padrão:

```sql
-- Inserir status padrão
INSERT INTO service_status (id, name, description, "order") VALUES
  ('desmontagem', 'Desmontagem', 'Etapa de desmontagem do motor', 1),
  ('avaliacao', 'Avaliação de peças', 'Avaliação das peças do motor', 2),
  ('compra', 'Compra de componentes', 'Compra de componentes necessários', 3),
  ('montagem', 'Montagem', 'Etapa de montagem do motor', 4),
  ('finalizacao', 'Finalização', 'Etapa final do processo', 5)
ON CONFLICT (id) DO NOTHING;
```

Clique em "RUN" para executar o script.

## Passo 4: Verificar a Criação das Tabelas

Para verificar se as tabelas foram criadas corretamente, execute:

```sql
-- Verificar tabelas criadas
SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';
```

## Passo 5: Verificar os Dados Inseridos

Para verificar se os status padrão foram inseridos:

```sql
-- Verificar status inseridos
SELECT * FROM service_status;
```

## Credenciais do Projeto

- **URL do Projeto**: https://asqojjwcosdksnpvycxp.supabase.co
- **Chave Anônima**: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFzcW9qandjb3Nka3NucHZ5Y3hwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY0NzMxMzIsImV4cCI6MjA3MjA0OTEzMn0.n_sbBCuSqKaIw4xasgduY0coeeXZsH9qhVQuX-dLEf0
- **Chave de Serviço**: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFzcW9qandjb3Nka3NucHZ5Y3hwIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjQ3MzEzMiwiZXhwIjoyMDcyMDQ5MTMyfQ.OZSxF3A-D7O4mmV8de-5x2kmKjNEMwUcgZCoL55JhA0