import React, { useState } from 'react'
import { useDrag } from 'react-dnd'
import { ServiceProcess, ServiceImage } from '../types'
import ServiceDetailModal from './ServiceDetailModal'

interface ServiceCardProps {
  process: ServiceProcess
  images: ServiceImage[]
}

const ServiceCard: React.FC<ServiceCardProps> = ({ process, images }) => {
  const [{ isDragging }, drag] = useDrag({
    type: 'SERVICE_CARD',
    item: { id: process.id },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging()
    })
  })
  
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <div 
        ref={drag}
        className={`bg-white rounded-lg shadow p-4 cursor-move ${isDragging ? 'opacity-50' : 'opacity-100'}`}
        onClick={() => setIsModalOpen(true)}
      >
        <div className="flex justify-between items-start">
          <div>
            <h4 className="font-semibold">Serviço #{process.id.slice(0, 8)}</h4>
            <p className="text-sm text-gray-600 mt-1">{process.description}</p>
          </div>
        </div>
        
        {images.length > 0 && (
          <div className="mt-3">
            <div className="grid grid-cols-3 gap-1">
              {images.slice(0, 3).map((image, index) => (
                <div key={image.id} className="aspect-square bg-gray-200 rounded overflow-hidden">
                  {image.image_url ? (
                    <img 
                      src={image.image_url} 
                      alt={image.description} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
              {images.length > 3 && (
                <div className="aspect-square bg-gray-200 rounded flex items-center justify-center">
                  <span className="text-xs font-semibold">+{images.length - 3}</span>
                </div>
              )}
            </div>
          </div>
        )}
        
        <div className="mt-3 text-xs text-gray-500">
          Atualizado: {new Date(process.updated_at).toLocaleDateString('pt-BR')}
        </div>
      </div>
      
      <ServiceDetailModal 
        process={process}
        images={images}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  )
}

export default ServiceCard