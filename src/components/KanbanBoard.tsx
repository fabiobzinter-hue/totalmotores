import React, { useState, useEffect } from 'react'
import { DndProvider, useDrag, useDrop } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import { Vehicle, ServiceProcess, ServiceImage, ServiceStatus } from '../types'
import { getServiceProcesses, getServiceStatuses, updateServiceProcess, getServiceImages } from '../services/supabaseService'
import KanbanColumn from './KanbanColumn'
import ServiceCard from './ServiceCard'
import AddServiceModal from './AddServiceModal'

const KanbanBoard: React.FC = () => {
  const [processes, setProcesses] = useState<ServiceProcess[]>([])
  const [statuses, setStatuses] = useState<ServiceStatus[]>([])
  const [images, setImages] = useState<Record<string, ServiceImage[]>>({})
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [processesData, statusesData] = await Promise.all([
        getServiceProcesses(),
        getServiceStatuses()
      ])
      
      setProcesses(processesData)
      setStatuses(statusesData)
      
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

  const moveProcess = async (processId: string, newStatus: string) => {
    try {
      const updatedProcess = await updateServiceProcess(processId, { status: newStatus })
      
      setProcesses(prev => 
        prev.map(p => p.id === processId ? updatedProcess : p)
      )
    } catch (error) {
      console.error('Erro ao mover processo:', error)
    }
  }

  const handleServiceAdded = () => {
    // Recarregar os dados após adicionar um novo serviço
    fetchData()
  }

  if (loading) {
    return <div className="flex justify-center items-center h-64">Carregando...</div>
  }

  return (
    <div className="kanban-board">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Kanban de Processos</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Adicionar Serviço
        </button>
      </div>
      
      <DndProvider backend={HTML5Backend}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {statuses.map(status => (
            <KanbanColumn
              key={status.id}
              status={status}
              processes={processes.filter(p => p.status === status.id)}
              onDrop={moveProcess}
              images={images}
            />
          ))}
        </div>
      </DndProvider>
      
      <AddServiceModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onServiceAdded={handleServiceAdded} 
      />
    </div>
  )
}

export default KanbanBoard