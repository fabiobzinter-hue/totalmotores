import React, { useState } from 'react'
import { 
  MagnifyingGlassIcon, 
  PlusIcon, 
  PencilIcon, 
  TrashIcon 
} from '@heroicons/react/24/outline'
import InventoryModal from './InventoryModal'
import InventoryHistory from './InventoryHistory'

interface InventoryItem {
  id: string
  name: string
  category: string
  quantity: number
  minQuantity: number
  unitPrice: number
  supplier: string
  lastUpdated: Date
}

const InventoryManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null)
  const [activeTab, setActiveTab] = useState<'inventory' | 'history'>('inventory')

  // Dados simulados de inventário
  // Em uma implementação real, isso viria de uma tabela no banco de dados
  const [inventory, setInventory] = useState<InventoryItem[]>([
    {
      id: '1',
      name: 'Anel de Compressão',
      category: 'Motor',
      quantity: 45,
      minQuantity: 50,
      unitPrice: 12.50,
      supplier: 'Fornecedor A',
      lastUpdated: new Date()
    },
    {
      id: '2',
      name: 'Segmento de Anel',
      category: 'Motor',
      quantity: 38,
      minQuantity: 40,
      unitPrice: 8.75,
      supplier: 'Fornecedor B',
      lastUpdated: new Date()
    },
    {
      id: '3',
      name: 'Pistão',
      category: 'Motor',
      quantity: 32,
      minQuantity: 25,
      unitPrice: 85.00,
      supplier: 'Fornecedor C',
      lastUpdated: new Date()
    },
    {
      id: '4',
      name: 'Biela',
      category: 'Motor',
      quantity: 28,
      minQuantity: 30,
      unitPrice: 120.00,
      supplier: 'Fornecedor A',
      lastUpdated: new Date()
    },
    {
      id: '5',
      name: 'Válvula de Admissão',
      category: 'Cabeçote',
      quantity: 25,
      minQuantity: 20,
      unitPrice: 35.50,
      supplier: 'Fornecedor D',
      lastUpdated: new Date()
    }
  ])

  const filteredInventory = inventory.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.supplier.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddItem = (item: Omit<InventoryItem, 'id' | 'lastUpdated'>) => {
    const newItem: InventoryItem = {
      ...item,
      id: Math.random().toString(36).substr(2, 9),
      lastUpdated: new Date()
    }
    setInventory(prev => [...prev, newItem])
    setShowAddModal(false)
  }

  const handleUpdateItem = (updatedItem: InventoryItem) => {
    setInventory(prev => 
      prev.map(item => 
        item.id === updatedItem.id ? updatedItem : item
      )
    )
    setEditingItem(null)
  }

  const handleDeleteItem = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este item?')) {
      setInventory(prev => prev.filter(item => item.id !== id))
    }
  }

  const isLowStock = (item: InventoryItem) => {
    return item.quantity <= item.minQuantity
  }

  return (
    <div className="inventory-management p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Gerenciamento de Estoque</h2>
        <div className="flex space-x-2">
          <button
            onClick={() => setActiveTab('inventory')}
            className={`px-4 py-2 rounded-lg ${
              activeTab === 'inventory' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Estoque
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2 rounded-lg ${
              activeTab === 'history' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Histórico
          </button>
          {activeTab === 'inventory' && (
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded flex items-center"
            >
              <PlusIcon className="h-5 w-5 mr-1" />
              Adicionar Item
            </button>
          )}
        </div>
      </div>
      
      {activeTab === 'inventory' ? (
        <>
          {/* Barra de pesquisa */}
          <div className="mb-6">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Pesquisar peças..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          
          {/* Tabela de inventário */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Peça
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Categoria
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quantidade
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Preço Unitário
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Fornecedor
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Última Atualização
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredInventory.map((item) => (
                  <tr 
                    key={item.id} 
                    className={isLowStock(item) ? 'bg-red-50' : ''}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{item.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">{item.category}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`text-sm font-medium ${
                        isLowStock(item) ? 'text-red-600' : 'text-gray-900'
                      }`}>
                        {item.quantity}
                        {isLowStock(item) && (
                          <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                            Baixo estoque
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      R${item.unitPrice.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {item.supplier}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {item.lastUpdated.toLocaleDateString('pt-BR')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => setEditingItem(item)}
                        className="text-blue-600 hover:text-blue-900 mr-3"
                      >
                        <PencilIcon className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => handleDeleteItem(item.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <TrashIcon className="h-5 w-5" />
                      </button>
                    </td>
                  </tr>
                ))}
                
                {filteredInventory.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-6 py-4 text-center text-sm text-gray-500">
                      Nenhum item encontrado
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          {/* Resumo do estoque */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-blue-800">Total de Itens</h3>
              <p className="text-3xl font-bold text-blue-600">{inventory.length}</p>
            </div>
            
            <div className="bg-yellow-50 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-yellow-800">Itens com Baixo Estoque</h3>
              <p className="text-3xl font-bold text-yellow-600">
                {inventory.filter(isLowStock).length}
              </p>
            </div>
            
            <div className="bg-green-50 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-green-800">Valor Total em Estoque</h3>
              <p className="text-3xl font-bold text-green-600">
                R${inventory.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0).toFixed(2)}
              </p>
            </div>
          </div>
        </>
      ) : (
        <InventoryHistory />
      )}
      
      {/* Modais */}
      <InventoryModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSave={handleAddItem}
      />
      
      <InventoryModal
        isOpen={!!editingItem}
        onClose={() => setEditingItem(null)}
        item={editingItem}
        onSave={handleUpdateItem}
      />
    </div>
  )
}

export default InventoryManagement