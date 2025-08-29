import React, { useState } from 'react'
import { 
  ArrowsRightLeftIcon,
  ChevronLeftIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline'

interface InventoryMovement {
  id: string
  itemId: string
  itemName: string
  type: 'entrada' | 'saida'
  quantity: number
  unitPrice: number
  totalPrice: number
  reason: string
  date: Date
  user: string
}

const InventoryHistory: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  // Dados simulados de movimentações
  // Em uma implementação real, isso viria de uma tabela no banco de dados
  const movements: InventoryMovement[] = [
    {
      id: '1',
      itemId: '1',
      itemName: 'Anel de Compressão',
      type: 'entrada',
      quantity: 50,
      unitPrice: 12.50,
      totalPrice: 625.00,
      reason: 'Compra de estoque',
      date: new Date(Date.now() - 86400000),
      user: 'João Silva'
    },
    {
      id: '2',
      itemId: '2',
      itemName: 'Segmento de Anel',
      type: 'saida',
      quantity: 5,
      unitPrice: 8.75,
      totalPrice: 43.75,
      reason: 'Utilizado em serviço #TM-1234',
      date: new Date(Date.now() - 172800000),
      user: 'Maria Santos'
    },
    {
      id: '3',
      itemId: '3',
      itemName: 'Pistão',
      type: 'entrada',
      quantity: 30,
      unitPrice: 85.00,
      totalPrice: 2550.00,
      reason: 'Compra de estoque',
      date: new Date(Date.now() - 259200000),
      user: 'Pedro Costa'
    },
    {
      id: '4',
      itemId: '1',
      itemName: 'Anel de Compressão',
      type: 'saida',
      quantity: 10,
      unitPrice: 12.50,
      totalPrice: 125.00,
      reason: 'Utilizado em serviço #TM-5678',
      date: new Date(Date.now() - 345600000),
      user: 'Ana Oliveira'
    },
    {
      id: '5',
      itemId: '4',
      itemName: 'Biela',
      type: 'entrada',
      quantity: 25,
      unitPrice: 120.00,
      totalPrice: 3000.00,
      reason: 'Compra de estoque',
      date: new Date(Date.now() - 432000000),
      user: 'Carlos Lima'
    }
  ]

  const totalPages = Math.ceil(movements.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentMovements = movements.slice(startIndex, endIndex)

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold">Histórico de Movimentações</h3>
        <div className="flex items-center space-x-2">
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className={`p-2 rounded-full ${currentPage === 1 ? 'text-gray-400' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <span className="text-sm font-medium">
            {currentPage} de {totalPages}
          </span>
          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className={`p-2 rounded-full ${currentPage === totalPages ? 'text-gray-400' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <ChevronRightIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Data
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Peça
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Tipo
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Quantidade
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Valor Unitário
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Valor Total
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Motivo
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Usuário
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {currentMovements.map((movement) => (
              <tr key={movement.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {movement.date.toLocaleDateString('pt-BR')}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {movement.itemName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    movement.type === 'entrada' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {movement.type === 'entrada' ? 'Entrada' : 'Saída'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {movement.quantity}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  R${movement.unitPrice.toFixed(2)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  R${movement.totalPrice.toFixed(2)}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {movement.reason}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {movement.user}
                </td>
              </tr>
            ))}
            
            {currentMovements.length === 0 && (
              <tr>
                <td colSpan={8} className="px-6 py-4 text-center text-sm text-gray-500">
                  Nenhuma movimentação encontrada
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      <div className="mt-6 flex justify-between items-center">
        <div className="text-sm text-gray-500">
          Total de movimentações: {movements.length}
        </div>
        <div className="text-sm text-gray-500">
          Valor total movimentado: R${movements.reduce((sum, movement) => sum + movement.totalPrice, 0).toFixed(2)}
        </div>
      </div>
    </div>
  )
}

export default InventoryHistory