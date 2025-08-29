import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

// Dados simulados de desempenho da equipe
// Em uma implementação real, isso viria de uma tabela no banco de dados
const TEAM_PERFORMANCE = [
  { name: 'João Silva', services: 42, completed: 38, efficiency: 90 },
  { name: 'Maria Santos', services: 38, completed: 35, efficiency: 92 },
  { name: 'Pedro Costa', services: 45, completed: 40, efficiency: 89 },
  { name: 'Ana Oliveira', services: 35, completed: 32, efficiency: 91 },
  { name: 'Carlos Lima', services: 40, completed: 37, efficiency: 93 }
]

const TeamPerformance: React.FC = () => {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">Desempenho da Equipe</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={TEAM_PERFORMANCE}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="services" name="Total de Serviços" fill="#8884d8" />
            <Bar dataKey="completed" name="Serviços Concluídos" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-6">
        <h4 className="text-md font-medium mb-3">Eficiência por Membro</h4>
        <div className="space-y-3">
          {TEAM_PERFORMANCE.map((member, index) => (
            <div key={index} className="flex items-center">
              <div className="w-32 text-sm font-medium">{member.name}</div>
              <div className="flex-1 ml-4">
                <div className="flex justify-between text-xs mb-1">
                  <span>Eficiência</span>
                  <span>{member.efficiency}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full" 
                    style={{ width: `${member.efficiency}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TeamPerformance