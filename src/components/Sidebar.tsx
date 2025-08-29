import React from 'react'

interface SidebarProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'kanban', label: 'Kanban' },
    { id: 'customers', label: 'Clientes' },
    { id: 'vehicles', label: 'Veículos' },
    { id: 'orders', label: 'Ordens de Serviço' },
    { id: 'inventory', label: 'Estoque' },
    { id: 'reports', label: 'Relatórios' },
    { id: 'settings', label: 'Configurações' }
  ]

  return (
    <div className="bg-gray-800 text-white w-64 min-h-screen p-4">
      <div className="mb-8">
        <h1 className="text-xl font-bold flex items-center">
          Totalmotores
        </h1>
        <p className="text-xs text-gray-400 mt-1">Sistema de Gestão</p>
      </div>
      
      <nav>
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="absolute bottom-4 left-4 right-4 text-xs text-gray-500">
        <p>Versão 1.0.0</p>
        <p className="mt-1">© {new Date().getFullYear()} Totalmotores</p>
      </div>
    </div>
  )
}

export default Sidebar