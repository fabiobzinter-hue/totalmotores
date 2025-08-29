import React, { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { getServiceProcesses } from '../services/supabaseService'
import { ServiceProcess } from '../types'

const FrequentCustomers: React.FC = () => {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const processes = await getServiceProcesses()
      
      // Contar serviços por veículo (como proxy para clientes frequentes)
      const vehicleCount: Record<string, number> = {}
      
      processes.forEach(process => {
        vehicleCount[process.vehicle_id] = (vehicleCount[process.vehicle_id] || 0) + 1
      })
      
      // Converter para o formato do gráfico e ordenar por frequência
      const chartData = Object.entries(vehicleCount)
        .map(([vehicleId, count]) => ({
          vehicleId,
          count
        }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10) // Top 10 veículos
        
      setData(chartData)
    } catch (error) {
      console.error('Erro ao carregar dados:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="flex justify-center items-center h-64">Carregando...</div>
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">Veículos Mais Frequentes</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{
              top: 5,
              right: 30,
              left: 100,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis 
              dataKey="vehicleId" 
              type="category" 
              width={80}
              tick={{ fontSize: 12 }}
            />
            <Tooltip 
              formatter={(value) => [`${value} visitas`, 'Frequência']}
              labelFormatter={(value) => `Veículo: ${value}`}
            />
            <Legend />
            <Bar 
              dataKey="count" 
              name="Número de Visitas" 
              fill="#82ca9d" 
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-4 text-sm text-gray-600">
        <p>* Baseado no número de serviços realizados por veículo</p>
      </div>
    </div>
  )
}

export default FrequentCustomers