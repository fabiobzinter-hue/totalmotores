import React, { useState, useEffect } from 'react'
import { ExclamationTriangleIcon, InformationCircleIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline'

interface Alert {
  id: string
  type: 'warning' | 'info' | 'success' | 'error'
  title: string
  message: string
  timestamp: Date
  read: boolean
}

const AlertsPanel: React.FC = () => {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: '1',
      type: 'warning',
      title: 'Estoque Baixo',
      message: 'Peça "Anel de Compressão" está com estoque abaixo do mínimo recomendado',
      timestamp: new Date(Date.now() - 3600000), // 1 hora atrás
      read: false
    },
    {
      id: '2',
      type: 'info',
      title: 'Novo Serviço',
      message: 'Novo serviço adicionado para o veículo ABC-1234',
      timestamp: new Date(Date.now() - 7200000), // 2 horas atrás
      read: false
    },
    {
      id: '3',
      type: 'success',
      title: 'Serviço Concluído',
      message: 'Serviço #TM-7890 foi marcado como concluído',
      timestamp: new Date(Date.now() - 86400000), // 1 dia atrás
      read: true
    },
    {
      id: '4',
      type: 'error',
      title: 'Falha no Upload',
      message: 'Falha ao fazer upload de imagens para o serviço #TM-5678',
      timestamp: new Date(Date.now() - 172800000), // 2 dias atrás
      read: true
    }
  ])

  const [showAll, setShowAll] = useState(false)

  const unreadCount = alerts.filter(alert => !alert.read).length

  const markAsRead = (id: string) => {
    setAlerts(prev => 
      prev.map(alert => 
        alert.id === id ? { ...alert, read: true } : alert
      )
    )
  }

  const markAllAsRead = () => {
    setAlerts(prev => 
      prev.map(alert => ({ ...alert, read: true }))
    )
  }

  const getIcon = (type: Alert['type']) => {
    switch (type) {
      case 'warning':
        return <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500" />
      case 'info':
        return <InformationCircleIcon className="h-5 w-5 text-blue-500" />
      case 'success':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />
      case 'error':
        return <XCircleIcon className="h-5 w-5 text-red-500" />
      default:
        return null
    }
  }

  const getTypeColor = (type: Alert['type']) => {
    switch (type) {
      case 'warning':
        return 'border-yellow-500 bg-yellow-50'
      case 'info':
        return 'border-blue-500 bg-blue-50'
      case 'success':
        return 'border-green-500 bg-green-50'
      case 'error':
        return 'border-red-500 bg-red-50'
      default:
        return 'border-gray-500 bg-gray-50'
    }
  }

  const filteredAlerts = showAll ? alerts : alerts.filter(alert => !alert.read)

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Alertas e Notificações</h3>
        <div className="flex space-x-2">
          {unreadCount > 0 && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
              {unreadCount} não lidos
            </span>
          )}
          <button
            onClick={markAllAsRead}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            Marcar todos como lidos
          </button>
        </div>
      </div>
      
      <div className="mb-4">
        <button
          onClick={() => setShowAll(!showAll)}
          className="text-sm text-gray-600 hover:text-gray-800"
        >
          {showAll ? 'Mostrar apenas não lidos' : 'Mostrar todos'}
        </button>
      </div>
      
      <div className="space-y-3">
        {filteredAlerts.length > 0 ? (
          filteredAlerts.map(alert => (
            <div 
              key={alert.id} 
              className={`border-l-4 p-4 ${getTypeColor(alert.type)} ${!alert.read ? 'ring-2 ring-blue-200' : ''}`}
            >
              <div className="flex">
                <div className="flex-shrink-0">
                  {getIcon(alert.type)}
                </div>
                <div className="ml-3 flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium">{alert.title}</h4>
                    {!alert.read && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        Novo
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-gray-600">
                    {alert.message}
                  </p>
                  <div className="mt-2 flex items-center text-xs text-gray-500">
                    <span>
                      {alert.timestamp.toLocaleDateString('pt-BR')} às {alert.timestamp.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    {!alert.read && (
                      <button
                        onClick={() => markAsRead(alert.id)}
                        className="ml-2 text-blue-600 hover:text-blue-800"
                      >
                        Marcar como lido
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-gray-500">
            <InformationCircleIcon className="h-12 w-12 mx-auto text-gray-300" />
            <p className="mt-2">Nenhum alerta encontrado</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default AlertsPanel