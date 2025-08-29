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

-- Inserir status padrão
INSERT INTO service_status (id, name, description, "order") VALUES
  ('desmontagem', 'Desmontagem', 'Etapa de desmontagem do motor', 1),
  ('avaliacao', 'Avaliação de peças', 'Avaliação das peças do motor', 2),
  ('compra', 'Compra de componentes', 'Compra de componentes necessários', 3),
  ('montagem', 'Montagem', 'Etapa de montagem do motor', 4),
  ('finalizacao', 'Finalização', 'Etapa final do processo', 5)
ON CONFLICT (id) DO NOTHING;