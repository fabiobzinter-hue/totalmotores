import React, { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { getServiceProcesses, getServiceStatuses, getVehicles } from '../services/supabaseService'
import { ServiceProcess, ServiceStatus, Vehicle } from '../types'
import AverageTimeChart from './AverageTimeChart'
import FrequentCustomers from './FrequentCustomers'
import MostUsedParts from './MostUsedParts'
import RevenueChart from './RevenueChart'
import AlertsPanel from './AlertsPanel'
import ServiceCalendar from './ServiceCalendar'
import TeamPerformance from './TeamPerformance'

const Dashboard: React.FC = () => {
  const [processes, setProcesses] = useState<ServiceProcess[]>([])
  const [statuses, setStatuses] = useState<ServiceStatus[]>([])
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [processesData, statusesData, vehiclesData] = await Promise.all([
        getServiceProcesses(),
        getServiceStatuses(),
        getVehicles()
      ])
      
      setProcesses(processesData)
      setStatuses(statusesData)
      setVehicles(vehiclesData)
    } catch (error) {
      console.error('Erro ao carregar dados:', error)
    } finally {
      setLoading(false)
    }
  }

  // Preparar dados para o gráfico de status
  const statusData = statuses.map(status => {
    const count = processes.filter(p => p.status === status.id).length
    return {
      name: status.name,
      value: count
    }
  })

  // Preparar dados para o gráfico de veículos por marca
  const brandCount: Record<string, number> = {}
  vehicles.forEach(vehicle => {
    brandCount[vehicle.brand] = (brandCount[vehicle.brand] || 0) + 1
  })
  
  const brandData = Object.entries(brandCount).map(([brand, count]) => ({
    name: brand,
    value: count
  }))

  // Cores para os gráficos
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8']

  if (loading) {
    return <div className="flex justify-center items-center h-64">Carregando...</div>
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold mb-6">Dashboard de Gestão</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="bg-blue-100 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-blue-800">Veículos</h3>
          <p className="text-3xl font-bold text-blue-600">23</p>
          <p className="text-sm text-blue-500">Total de veículos cadastrados</p>
        </div>
        
        <div className="bg-green-100 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-green-800">Serviços</h3>
          <p className="text-3xl font-bold text-green-600">15</p>
          <p className="text-sm text-green-500">Serviços em andamento</p>
        </div>
        
        <div className="bg-yellow-100 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-yellow-800">Clientes</h3>
          <p className="text-3xl font-bold text-yellow-600">42</p>
          <p className="text-sm text-yellow-500">Clientes cadastrados</p>
        </div>
        
        <div className="bg-purple-100 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-purple-800">Peças</h3>
          <p className="text-3xl font-bold text-purple-600">156</p>
          <p className="text-sm text-purple-500">Itens em estoque</p>
        </div>
      </div>
      
      <div className="bg-gray-100 p-6 rounded-lg shadow mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Serviços por Status</h3>
        <div className="grid grid-cols-5 gap-4 text-center">
          <div className="bg-white p-3 rounded shadow">
            <p className="text-lg font-bold text-gray-700">3</p>
            <p className="text-xs text-gray-500">Desmontagem</p>
          </div>
          <div className="bg-white p-3 rounded shadow">
            <p className="text-lg font-bold text-gray-700">5</p>
            <p className="text-xs text-gray-500">Avaliação</p>
          </div>
          <div className="bg-white p-3 rounded shadow">
            <p className="text-lg font-bold text-gray-700">2</p>
            <p className="text-xs text-gray-500">Compra</p>
          </div>
          <div className="bg-white p-3 rounded shadow">
            <p className="text-lg font-bold text-gray-700">4</p>
            <p className="text-xs text-gray-500">Montagem</p>
          </div>
          <div className="bg-white p-3 rounded shadow">
            <p className="text-lg font-bold text-gray-700">1</p>
            <p className="text-xs text-gray-500">Finalização</p>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-100 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Serviços Recentes</h3>
          <ul className="space-y-2">
            <li className="bg-white p-3 rounded shadow">
              <p className="font-medium">Ford F-1000 - Motor 4.9</p>
              <p className="text-sm text-gray-500">Cliente: João Silva</p>
            </li>
            <li className="bg-white p-3 rounded shadow">
              <p className="font-medium">VW Gol - Motor AP 1.8</p>
              <p className="text-sm text-gray-500">Cliente: Maria Santos</p>
            </li>
            <li className="bg-white p-3 rounded shadow">
              <p className="font-medium">Fiat Uno - Motor Fire 1.0</p>
              <p className="text-sm text-gray-500">Cliente: Pedro Costa</p>
            </li>
          </ul>
        </div>
        
        <div className="bg-gray-100 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Alertas</h3>
          <ul className="space-y-2">
            <li className="bg-red-50 border-l-4 border-red-500 p-3 rounded shadow">
              <p className="font-medium text-red-700">Estoque baixo - Pistões</p>
              <p className="text-sm text-red-500">Restam apenas 5 unidades</p>
            </li>
            <li className="bg-yellow-50 border-l-4 border-yellow-500 p-3 rounded shadow">
              <p className="font-medium text-yellow-700">Serviço atrasado - #TM1234</p>
              <p className="text-sm text-yellow-500">Previsão: 23/08/2025</p>
            </li>
            <li className="bg-blue-50 border-l-4 border-blue-500 p-3 rounded shadow">
              <p className="font-medium text-blue-700">Revisão necessária</p>
              <p className="text-sm text-blue-500">Equipamento: Fresadora</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Dashboard