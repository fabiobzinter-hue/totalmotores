export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  cpf_cnpj: string
  created_at: string
  updated_at: string
}

export interface Vehicle {
  id: string
  brand: string
  model: string
  year: number
  engine_type: string
  symptoms: string
  customer_id: string
  created_at: string
}

export interface ServiceProcess {
  id: string
  vehicle_id: string
  status: 'desmontagem' | 'avaliacao' | 'compra' | 'montagem' | 'finalizacao'
  description: string
  created_at: string
  updated_at: string
}

export interface ServiceImage {
  id: string
  service_id: string
  image_url: string
  description: string
  created_at: string
}

export interface ServiceStatus {
  id: string
  name: string
  description: string
  order: number
}