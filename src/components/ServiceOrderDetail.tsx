import React from 'react'
import { ServiceOrder } from './ServiceOrders'

interface ServiceOrderDetailProps {
  order: ServiceOrder | null
  isOpen: boolean
  onClose: () => void
}

const ServiceOrderDetail: React.FC<ServiceOrderDetailProps> = ({ order, isOpen, onClose }) => {
  if (!isOpen || !order) return null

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

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold">Ordem de Serviço #{order.id}</h2>
              <p className="text-gray-600">Detalhes da ordem de serviço</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-lg font-semibold mb-3">Informações do Cliente</h3>
              <div className="space-y-2">
                <div>
                  <label className="text-sm font-medium text-gray-500">Nome</label>
                  <p className="mt-1">{order.clientName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">ID do Cliente</label>
                  <p className="mt-1">{order.clientId}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-lg font-semibold mb-3">Informações do Veículo</h3>
              <div className="space-y-2">
                <div>
                  <label className="text-sm font-medium text-gray-500">Veículo</label>
                  <p className="mt-1">{order.vehicle}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Placa</label>
                  <p className="mt-1">{order.vehicleId}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="text-lg font-semibold mb-3">Detalhes da Ordem de Serviço</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Status</label>
                <p className="mt-1">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(order.status)}`}>
                    {getStatusText(order.status)}
                  </span>
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Data de Criação</label>
                <p className="mt-1">{order.createdAt.toLocaleDateString('pt-BR')}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Última Atualização</label>
                <p className="mt-1">{order.updatedAt.toLocaleDateString('pt-BR')}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Valor Total</label>
                <p className="mt-1 font-semibold">
                  {order.totalValue > 0 ? `R$${order.totalValue.toFixed(2)}` : 'Pendente'}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="text-lg font-semibold mb-3">Descrição do Serviço</h3>
            <p className="text-gray-700">{order.description}</p>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-3">Serviços Realizados</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center border-b pb-2">
                <div>
                  <p className="font-medium">Retífica de cilindro</p>
                  <p className="text-sm text-gray-600">Substituição de anéis de compressão</p>
                </div>
                <p className="font-medium">R$ 250,00</p>
              </div>
              <div className="flex justify-between items-center border-b pb-2">
                <div>
                  <p className="font-medium">Troca de óleo</p>
                  <p className="text-sm text-gray-600">Óleo sintético 10W30</p>
                </div>
                <p className="font-medium">R$ 80,00</p>
              </div>
              <div className="flex justify-between items-center border-b pb-2">
                <div>
                  <p className="font-medium">Alinhamento de válvulas</p>
                  <p className="text-sm text-gray-600">Ajuste de folga térmica</p>
                </div>
                <p className="font-medium">R$ 120,00</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t">
              <div className="flex justify-between">
                <p className="font-semibold">Total:</p>
                <p className="font-bold text-lg">R$ 450,00</p>
              </div>
            </div>
          </div>
          
          <div className="flex justify-end space-x-3 mt-6">
            <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">
              Imprimir
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              Editar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ServiceOrderDetail