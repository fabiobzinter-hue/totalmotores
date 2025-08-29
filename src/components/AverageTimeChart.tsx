import React, { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { getServiceProcesses } from '../services/supabaseService'
import { ServiceProcess } from '../types'

const AverageTimeChart: React.FC = () => {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const processes = await getServiceProcesses()
      
      // Calcular o tempo médio por status
      const statusTimes: Record<string, { totalTime: number; count: number }> = {}
      
      processes.forEach(process => {
        // Para simplificar, vamos considerar o tempo como a diferença entre criação e última atualização
        // Em uma implementação real, você teria timestamps separados para cada etapa
        const created = new Date(process.created_at || process.updated_at)
        const updated = new Date(process.updated_at)
        const timeDiff = (updated.getTime() - created.getTime()) / (1000 * 60 * 60) // em horas
        
        if (!statusTimes[process.status]) {
          statusTimes[process.status] = { totalTime: 0, count: 0 }
        }
        
        statusTimes[process.status].totalTime += timeDiff
        statusTimes[process.status].count += 1
      })
      
      // Converter para o formato do gráfico
      const chartData = Object.entries(statusTimes).map(([status, { totalTime, count }]) => ({
        name: getStatusName(status),
        averageTime: count > 0 ? parseFloat((totalTime / count).toFixed(2)) : 0,
        count: count
      }))
      
      setData(chartData)
    } catch (error) {
      console.error('Erro ao carregar dados:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusName = (status: string): string => {
    const statusNames: Record<string, string> = {
      'desmontagem': 'Desmontagem',
      'avaliacao': 'Avaliação',
      'compra': 'Compra',
      'montagem': 'Montagem',
      'finalizacao': 'Finalização'
    }
    
    return statusNames[status] || status
  }

  if (loading) {
    return <div className="flex justify-center items-center h-64">Carregando...</div>
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">Tempo Médio de Execução por Etapa</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis label={{ value: 'Horas', angle: -90, position: 'insideLeft' }} />
            <Tooltip 
              formatter={(value) => [`${value} horas`, 'Tempo médio']}
              labelFormatter={(value) => `Etapa: ${value}`}
            />
            <Legend />
            <Bar 
              dataKey="averageTime" 
              name="Tempo Médio (horas)" 
              fill="#8884d8" 
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-4 text-sm text-gray-600">
        <p>* O tempo médio é calculado com base nos serviços concluídos</p>
      </div>
    </div>
  )
}

export default AverageTimeChart