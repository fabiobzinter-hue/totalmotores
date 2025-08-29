import React, { useState } from 'react'
import { 
  MagnifyingGlassIcon, 
  PlusIcon, 
  PencilIcon, 
  EyeIcon,
  PrinterIcon
} from '@heroicons/react/24/outline'
import ServiceOrderDetail from './ServiceOrderDetail'

interface ServiceOrder {
  id: string
  vehicleId: string
  clientId: string
  clientName: string
  vehicle: string
  status: 'aberta' | 'em_andamento' | 'concluida' | 'cancelada'
  createdAt: Date
  updatedAt: Date
  totalValue: number
  description: string
}

const ServiceOrders: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [viewingOrder, setViewingOrder] = useState<ServiceOrder | null>(null)
  const [statusFilter, setStatusFilter] = useState<'all' | ServiceOrder['status']>('all')

  // Dados simulados de ordens de serviço
  // Em uma implementação real, isso viria de uma tabela no banco de dados
  const [orders, setOrders] = useState<ServiceOrder[]>([
    {
      id: 'OS-001',
      vehicleId: 'ABC-1234',
      clientId: 'CLI-001',
      clientName: 'João da Silva',
      vehicle: 'Honda CG 150 Titan',
      status: 'em_andamento',
      createdAt: new Date(Date.now() - 86400000),
      updatedAt: new Date(Date.now() - 43200000),
      totalValue: 450.00,
      description: 'Retífica completa do motor'
    },
    {
      id: 'OS-002',
      vehicleId: 'XYZ-5678',
      clientId: 'CLI-002',
      clientName: 'Maria Santos',
      vehicle: 'Yamaha Factor 150',
      status: 'concluida',
      createdAt: new Date(Date.now() - 172800000),
      updatedAt: new Date(Date.now() - 86400000),
      totalValue: 320.50,
      description: 'Troca de óleo e filtros'
    },
    {
      id: 'OS-003',
      vehicleId: 'DEF-9012',
      clientId: 'CLI-003',
      clientName: 'Pedro Costa',
      vehicle: 'Suzuki Burgman 125',
      status: 'aberta',
      createdAt: new Date(Date.now() - 259200000),
      updatedAt: new Date(Date.now() - 259200000),
      totalValue: 0,
      description: 'Diagnóstico de problemas no motor'
    },
    {
      id: 'OS-004',
      vehicleId: 'GHI-3456',
      clientId: 'CLI-004',
      clientName: 'Ana Oliveira',
      vehicle: 'Honda Bros 160',
      status: 'concluida',
      createdAt: new Date(Date.now() - 345600000),
      updatedAt: new Date(Date.now() - 259200000),
      totalValue: 780.00,
      description: 'Troca de biela e pistão'
    }
  ])

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.vehicle.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: ServiceOrder['status']) => {
    switch (status) {
      case 'aberta':
        return 'bg-blue-100 text-blue-800'
      case 'em_andamento':
        return 'bg-yellow-100 text-yellow-800'
      case 'concluida':
        return 'bg-green-100 text-green-800'
      case 'cancelada':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status: ServiceOrder['status']) => {
    switch (status) {
      case 'aberta':
        return 'Aberta'
      case 'em_andamento':
        return 'Em Andamento'
      case 'concluida':
        return 'Concluída'
      case 'cancelada':
        return 'Cancelada'
      default:
        return status
    }
  }

  const handlePrintOrder = (order: ServiceOrder) => {
    // Em uma implementação real, isso geraria um PDF da ordem de serviço
    alert(`Imprimir ordem de serviço ${order.id}`)
  }

  return (
    <div className="service-orders p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Ordens de Serviço</h2>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded flex items-center"
        >
          <PlusIcon className="h-5 w-5 mr-1" />
          Nova Ordem de Serviço
        </button>
      </div>
      
      {/* Filtros */}
      <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Pesquisar ordens de serviço..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        
        <div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
          >
            <option value="all">Todos os status</option>
            <option value="aberta">Aberta</option>
            <option value="em_andamento">Em Andamento</option>
            <option value="concluida">Concluída</option>
            <option value="cancelada">Cancelada</option>
          </select>
        </div>
        
        <div>
          <button className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded">
            Exportar Relatório
          </button>
        </div>
      </div>
      
      {/* Tabela de ordens de serviço */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                OS
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Cliente
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Veículo
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Data de Criação
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Valor Total
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredOrders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {order.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {order.clientName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {order.vehicle}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(order.status)}`}>
                    {getStatusText(order.status)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {order.createdAt.toLocaleDateString('pt-BR')}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  {order.totalValue > 0 ? `R$${order.totalValue.toFixed(2)}` : 'Pendente'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button
                    onClick={() => setViewingOrder(order)}
                    className="text-blue-600 hover:text-blue-900 mr-3"
                  >
                    <EyeIcon className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => handlePrintOrder(order)}
                    className="text-green-600 hover:text-green-900"
                  >
                    <PrinterIcon className="h-5 w-5" />
                  </button>
                </td>
              </tr>
            ))}
            
            {filteredOrders.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-4 text-center text-sm text-gray-500">
                  Nenhuma ordem de serviço encontrada
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {/* Resumo */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-blue-800">Total de OS</h3>
          <p className="text-3xl font-bold text-blue-600">{orders.length}</p>
        </div>
        
        <div className="bg-yellow-50 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-yellow-800">Em Andamento</h3>
          <p className="text-3xl font-bold text-yellow-600">
            {orders.filter(o => o.status === 'em_andamento').length}
          </p>
        </div>
        
        <div className="bg-green-50 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-green-800">Concluídas</h3>
          <p className="text-3xl font-bold text-green-600">
            {orders.filter(o => o.status === 'concluida').length}
          </p>
        </div>
        
        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-gray-800">Valor Total</h3>
          <p className="text-3xl font-bold text-gray-600">
            R${orders.reduce((sum, order) => sum + order.totalValue, 0).toFixed(2)}
          </p>
        </div>
      </div>
      
      {/* Modal de detalhes */}
      <ServiceOrderDetail
        order={viewingOrder}
        isOpen={!!viewingOrder}
        onClose={() => setViewingOrder(null)}
      />
    </div>
  )
}

export default ServiceOrders