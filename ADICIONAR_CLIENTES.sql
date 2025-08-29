-- Criar tabela de clientes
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

-- Adicionar coluna customer_id à tabela vehicles se não existir
ALTER TABLE vehicles 
ADD COLUMN IF NOT EXISTS customer_id UUID REFERENCES customers(id);

-- Inserir alguns clientes de exemplo (opcional)
INSERT INTO customers (name, email, phone, address, city, state, cpf_cnpj) VALUES
  ('João Silva', 'joao@email.com', '(11) 99999-9999', 'Rua das Flores, 123', 'São Paulo', 'SP', '123.456.789-00'),
  ('Maria Santos', 'maria@email.com', '(11) 88888-8888', 'Av. Paulista, 456', 'São Paulo', 'SP', '987.654.321-00'),
  ('Pedro Costa', 'pedro@email.com', '(11) 77777-7777', 'Rua Augusta, 789', 'São Paulo', 'SP', '456.789.123-00')
ON CONFLICT DO NOTHING;