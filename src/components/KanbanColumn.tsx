import React from 'react'
import { useDrop } from 'react-dnd'
import { ServiceProcess, ServiceStatus, ServiceImage } from '../types'
import ServiceCard from './ServiceCard'

interface KanbanColumnProps {
  status: ServiceStatus
  processes: ServiceProcess[]
  onDrop: (processId: string, newStatus: string) => void
  images: Record<string, ServiceImage[]>
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({ status, processes, onDrop, images }) => {
  const [{ isOver }, drop] = useDrop({
    accept: 'SERVICE_CARD',
    drop: (item: { id: string }) => onDrop(item.id, status.id),
    collect: (monitor) => ({
      isOver: !!monitor.isOver()
    })
  })

  return (
    <div 
      ref={drop} 
      className={`bg-gray-100 rounded-lg p-4 min-h-[500px] ${isOver ? 'bg-blue-50 border-2 border-dashed border-blue-300' : ''}`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-lg">{status.name}</h3>
        <span className="bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold">
          {processes.length}
        </span>
      </div>
      
      <div className="space-y-3">
        {processes.map(process => (
          <ServiceCard 
            key={process.id} 
            process={process} 
            images={images[process.id] || []}
          />
        ))}
        
        {processes.length === 0 && (
          <div className="text-center text-gray-500 py-8">
            Nenhum serviço nesta etapa
          </div>
        )}
      </div>
    </div>
  )
}

export default KanbanColumn