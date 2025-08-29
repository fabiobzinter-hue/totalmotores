import { supabase } from '../supabaseClient'
import { Customer, Vehicle, ServiceProcess, ServiceImage, ServiceStatus } from '../types'

// Serviços para Clientes
export const getCustomers = async (): Promise<Customer[]> => {
  const { data, error } = await supabase
    .from('customers')
    .select('*')
    .order('name', { ascending: true })
  
  if (error) throw error
  return data || []
}

export const getCustomerById = async (id: string): Promise<Customer | null> => {
  const { data, error } = await supabase
    .from('customers')
    .select('*')
    .eq('id', id)
    .single()
  
  if (error) throw error
  return data
}

export const addCustomer = async (customer: Omit<Customer, 'id' | 'created_at' | 'updated_at'>): Promise<Customer> => {
  const { data, error } = await supabase
    .from('customers')
    .insert([{ ...customer, updated_at: new Date().toISOString() }])
    .select()
    .single()
  
  if (error) throw error
  return data
}

export const updateCustomer = async (id: string, updates: Partial<Customer>): Promise<Customer> => {
  const { data, error } = await supabase
    .from('customers')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()
  
  if (error) throw error
  return data
}

export const deleteCustomer = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('customers')
    .delete()
    .eq('id', id)
  
  if (error) throw error
}

// Serviços para Veículos
export const getVehicles = async (): Promise<Vehicle[]> => {
  const { data, error } = await supabase
    .from('vehicles')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data || []
}

export const getVehiclesByCustomer = async (customerId: string): Promise<Vehicle[]> => {
  const { data, error } = await supabase
    .from('vehicles')
    .select('*')
    .eq('customer_id', customerId)
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data || []
}

export const addVehicle = async (vehicle: Omit<Vehicle, 'id' | 'created_at'>): Promise<Vehicle> => {
  const { data, error } = await supabase
    .from('vehicles')
    .insert([{ ...vehicle }])
    .select()
    .single()
  
  if (error) throw error
  return data
}

export const updateVehicle = async (id: string, updates: Partial<Vehicle>): Promise<Vehicle> => {
  const { data, error } = await supabase
    .from('vehicles')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  
  if (error) throw error
  return data
}

// Serviços para Processos de Serviço
export const getServiceProcesses = async (): Promise<ServiceProcess[]> => {
  const { data, error } = await supabase
    .from('service_processes')
    .select('*')
    .order('updated_at', { ascending: false })
  
  if (error) throw error
  return data || []
}

export const getServiceProcessesByVehicle = async (vehicleId: string): Promise<ServiceProcess[]> => {
  const { data, error } = await supabase
    .from('service_processes')
    .select('*')
    .eq('vehicle_id', vehicleId)
    .order('updated_at', { ascending: false })
  
  if (error) throw error
  return data || []
}

export const addServiceProcess = async (process: Omit<ServiceProcess, 'id' | 'created_at' | 'updated_at'>): Promise<ServiceProcess> => {
  const { data, error } = await supabase
    .from('service_processes')
    .insert([{ ...process, updated_at: new Date().toISOString() }])
    .select()
    .single()
  
  if (error) throw error
  return data
}

export const updateServiceProcess = async (id: string, updates: Partial<ServiceProcess>): Promise<ServiceProcess> => {
  const { data, error } = await supabase
    .from('service_processes')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()
  
  if (error) throw error
  return data
}

// Serviços para Imagens
export const getServiceImages = async (serviceId: string): Promise<ServiceImage[]> => {
  const { data, error } = await supabase
    .from('service_images')
    .select('*')
    .eq('service_id', serviceId)
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data || []
}

export const addServiceImage = async (image: Omit<ServiceImage, 'id' | 'created_at'>): Promise<ServiceImage> => {
  const { data, error } = await supabase
    .from('service_images')
    .insert([{ ...image, created_at: new Date().toISOString() }])
    .select()
    .single()
  
  if (error) throw error
  return data
}

export const uploadServiceImage = async (file: File, serviceId: string): Promise<string> => {
  // Criar um nome único para o arquivo
  const fileExt = file.name.split('.').pop()
  const fileName = `${serviceId}/${Date.now()}.${fileExt}`
  
  // Upload para o Supabase Storage
  const { error: uploadError } = await supabase.storage
    .from('service-images')
    .upload(fileName, file)
  
  if (uploadError) throw uploadError
  
  // Obter a URL pública da imagem
  const { data: { publicUrl } } = supabase.storage
    .from('service-images')
    .getPublicUrl(fileName)
  
  return publicUrl
}

// Serviços para Status
export const getServiceStatuses = async (): Promise<ServiceStatus[]> => {
  const { data, error } = await supabase
    .from('service_status')
    .select('*')
    .order('order', { ascending: true })
  
  if (error) throw error
  return data || []
}