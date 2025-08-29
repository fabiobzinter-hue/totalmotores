import React, { useState, useEffect } from 'react'
import { getServiceProcesses, getServiceImages } from '../services/supabaseService'
import { ServiceProcess, ServiceImage } from '../types'
import jsPDF from 'jspdf'
import 'jspdf-autotable'

const ServiceReport: React.FC = () => {
  const [processes, setProcesses] = useState<ServiceProcess[]>([])
  const [images, setImages] = useState<Record<string, ServiceImage[]>>({})
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'completed'>('completed')
  const [dateRange, setDateRange] = useState<{ start: string; end: string }>({
    start: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0]
  })

  useEffect(() => {
    fetchData()
  }, [filter, dateRange])

  const fetchData = async () => {
    try {
      setLoading(true)
      let processesData = await getServiceProcesses()
      
      // Filtrar por status se necessário
      if (filter === 'completed') {
        processesData = processesData.filter(p => p.status === 'finalizacao')
      }
      
      // Filtrar por data
      processesData = processesData.filter(p => {
        const processDate = new Date(p.updated_at)
        const startDate = new Date(dateRange.start)
        const endDate = new Date(dateRange.end)
        endDate.setHours(23, 59, 59, 999) // Incluir todo o dia final
        return processDate >= startDate && processDate <= endDate
      })
      
      setProcesses(processesData)
      
      // Carregar imagens para cada processo
      const imagesData: Record<string, ServiceImage[]> = {}
      for (const process of processesData) {
        const processImages = await getServiceImages(process.id)
        imagesData[process.id] = processImages
      }
      setImages(imagesData)
    } catch (error) {
      console.error('Erro ao carregar dados:', error)
    } finally {
      setLoading(false)
    }
  }

  const generatePDF = () => {
    const doc = new jsPDF()
    
    // Título
    doc.setFontSize(18)
    doc.text('Relatório de Serviços', 105, 20, { align: 'center' })
    
    // Subtítulo com datas
    doc.setFontSize(12)
    doc.text(
      `Período: ${new Date(dateRange.start).toLocaleDateString('pt-BR')} - ${new Date(dateRange.end).toLocaleDateString('pt-BR')}`, 
      105, 30, 
      { align: 'center' }
    )
    
    // Tabela de dados
    const tableData = processes.map(process => [
      process.id.slice(0, 8),
      process.vehicle_id,
      new Date(process.updated_at).toLocaleDateString('pt-BR'),
      process.status === 'finalizacao' ? 'Concluído' : 'Em andamento'
    ])
    
    // @ts-ignore
    doc.autoTable({
      head: [['ID', 'Veículo', 'Data', 'Status']],
      body: tableData,
      startY: 40,
      styles: { fontSize: 10 },
      headStyles: { fillColor: [59, 130, 246] }, // Cor azul
    })
    
    // Resumo
    const completedCount = processes.filter(p => p.status === 'finalizacao').length
    const inProgressCount = processes.filter(p => p.status !== 'finalizacao').length
    
    doc.setFontSize(12)
    doc.text(`Total de serviços: ${processes.length}`, 14, doc.lastAutoTable.finalY + 10)
    doc.text(`Serviços concluídos: ${completedCount}`, 14, doc.lastAutoTable.finalY + 20)
    doc.text(`Serviços em andamento: ${inProgressCount}`, 14, doc.lastAutoTable.finalY + 30)
    
    // Salvar o PDF
    doc.save(`relatorio-servicos-${new Date().toISOString().split('T')[0]}.pdf`)
  }

  const statusNames: Record<string, string> = {
    'desmontagem': 'Desmontagem',
    'avaliacao': 'Avaliação de peças',
    'compra': 'Compra de componentes',
    'montagem': 'Montagem',
    'finalizacao': 'Finalização'
  }

  if (loading) {
    return <div className="flex justify-center items-center h-64">Carregando...</div>
  }

  return (
    <div className="service-report p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Relatório de Serviços</h2>
        <button
          onClick={generatePDF}
          className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
          Exportar PDF
        </button>
      </div>
      
      {/* Filtros */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Filtrar por:</label>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as 'all' | 'completed')}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            >
              <option value="all">Todos os serviços</option>
              <option value="completed">Apenas concluídos</option>
            </select>
          </div>
          
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Data inicial:</label>
            <input
              type="date"
              value={dateRange.start}
              onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            />
          </div>
          
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Data final:</label>
            <input
              type="date"
              value={dateRange.end}
              onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            />
          </div>
          
          <div className="flex items-end">
            <button
              onClick={fetchData}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-full"
            >
              Filtrar
            </button>
          </div>
        </div>
      </div>
      
      {/* Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-blue-800">Total de Serviços</h3>
          <p className="text-3xl font-bold text-blue-600">{processes.length}</p>
        </div>
        
        <div className="bg-green-50 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-green-800">Concluídos</h3>
          <p className="text-3xl font-bold text-green-600">
            {processes.filter(p => p.status === 'finalizacao').length}
          </p>
        </div>
        
        <div className="bg-yellow-50 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-yellow-800">Em Andamento</h3>
          <p className="text-3xl font-bold text-yellow-600">
            {processes.filter(p => p.status !== 'finalizacao').length}
          </p>
        </div>
      </div>
      
      {/* Tabela de serviços */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ID
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Veículo
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Última Atualização
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Imagens
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {processes.map((process) => (
              <tr key={process.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  #{process.id.slice(0, 8)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {process.vehicle_id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    process.status === 'finalizacao' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {statusNames[process.status] || process.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(process.updated_at).toLocaleDateString('pt-BR')}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {images[process.id]?.length || 0} imagens
                </td>
              </tr>
            ))}
            
            {processes.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-4 text-center text-sm text-gray-500">
                  Nenhum serviço encontrado
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ServiceReport