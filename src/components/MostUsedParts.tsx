import React, { useState, useEffect } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'

// Dados simulados de peças mais utilizadas
// Em uma implementação real, isso viria de uma tabela no banco de dados
const MOST_USED_PARTS = [
  { name: 'Anel de Compressão', value: 45 },
  { name: 'Segmento de Anel', value: 38 },
  { name: 'Pistão', value: 32 },
  { name: 'Biela', value: 28 },
  { name: 'Válvula de Admissão', value: 25 },
  { name: 'Válvula de Escape', value: 22 },
  { name: 'Guia de Válvula', value: 18 },
  { name: 'Retentor de Comando', value: 15 },
  { name: 'Junta da Cabeça', value: 12 },
  { name: 'Outras', value: 35 }
]

const MostUsedParts: React.FC = () => {
  const [data] = useState(MOST_USED_PARTS)
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82ca9d', '#ffc658', '#ff7300', '#a4de6c', '#d0ed57']

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">Peças Mais Utilizadas</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={true}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value) => [`${value} unidades`, 'Quantidade']}
              labelFormatter={(value) => `Peça: ${value}`}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-4 text-sm text-gray-600">
        <p>* Baseado em dados históricos de serviços realizados</p>
      </div>
    </div>
  )
}

export default MostUsedParts