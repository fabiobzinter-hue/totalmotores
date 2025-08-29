import React, { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

// Dados simulados de faturamento
// Em uma implementação real, isso viria de uma tabela no banco de dados
const REVENUE_DATA = [
  { month: 'Jan', revenue: 45000, services: 42 },
  { month: 'Fev', revenue: 38000, services: 38 },
  { month: 'Mar', revenue: 52000, services: 48 },
  { month: 'Abr', revenue: 48000, services: 45 },
  { month: 'Mai', revenue: 55000, services: 52 },
  { month: 'Jun', revenue: 62000, services: 58 },
  { month: 'Jul', revenue: 58000, services: 55 },
  { month: 'Ago', revenue: 65000, services: 62 },
  { month: 'Set', revenue: 72000, services: 68 },
  { month: 'Out', revenue: 68000, services: 65 },
  { month: 'Nov', revenue: 75000, services: 72 },
  { month: 'Dez', revenue: 82000, services: 78 }
]

const RevenueChart: React.FC = () => {
  const [data] = useState(REVENUE_DATA)

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">Faturamento por Período</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis 
              yAxisId="left"
              label={{ value: 'R$', angle: -90, position: 'insideLeft' }}
              tickFormatter={(value) => `R$${value/1000}k`}
            />
            <YAxis 
              yAxisId="right" 
              orientation="right" 
              label={{ value: 'Serviços', angle: 90, position: 'insideRight' }}
            />
            <Tooltip 
              formatter={(value, name) => {
                if (name === 'revenue') {
                  return [`R$${Number(value).toLocaleString('pt-BR')}`, 'Faturamento']
                }
                return [value, 'Serviços']
              }}
              labelFormatter={(value) => `Mês: ${value}`}
            />
            <Legend />
            <Line 
              yAxisId="left"
              type="monotone" 
              dataKey="revenue" 
              name="Faturamento (R$)" 
              stroke="#8884d8" 
              activeDot={{ r: 8 }} 
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="services" 
              name="Número de Serviços" 
              stroke="#82ca9d" 
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 rounded-lg p-4">
          <h4 className="text-sm font-medium text-blue-800">Faturamento Total</h4>
          <p className="text-xl font-bold text-blue-600">
            R${data.reduce((sum, item) => sum + item.revenue, 0).toLocaleString('pt-BR')}
          </p>
        </div>
        
        <div className="bg-green-50 rounded-lg p-4">
          <h4 className="text-sm font-medium text-green-800">Média Mensal</h4>
          <p className="text-xl font-bold text-green-600">
            R${Math.round(data.reduce((sum, item) => sum + item.revenue, 0) / data.length).toLocaleString('pt-BR')}
          </p>
        </div>
        
        <div className="bg-purple-50 rounded-lg p-4">
          <h4 className="text-sm font-medium text-purple-800">Total de Serviços</h4>
          <p className="text-xl font-bold text-purple-600">
            {data.reduce((sum, item) => sum + item.services, 0)}
          </p>
        </div>
      </div>
    </div>
  )
}

export default RevenueChart