import React, { useState } from 'react'
import { ServiceProcess, ServiceImage } from '../types'
import ImageGallery from './ImageGallery'

interface ServiceDetailModalProps {
  process: ServiceProcess | null
  images: ServiceImage[]
  isOpen: boolean
  onClose: () => void
}

const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({ process, images, isOpen, onClose }) => {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false)
  const [galleryIndex, setGalleryIndex] = useState(0)

  if (!isOpen || !process) return null

  const statusNames: Record<string, string> = {
    'desmontagem': 'Desmontagem',
    'avaliacao': 'Avaliação de peças',
    'compra': 'Compra de componentes',
    'montagem': 'Montagem',
    'finalizacao': 'Finalização'
  }

  const openGallery = (index: number) => {
    setGalleryIndex(index)
    setIsGalleryOpen(true)
  }

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-bold">Detalhes do Serviço #{process.id.slice(0, 8)}</h2>
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">Informações do Serviço</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Status</label>
                    <p className="mt-1">{statusNames[process.status] || process.status}</p>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-500">Descrição</label>
                    <p className="mt-1">{process.description}</p>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-500">ID do Veículo</label>
                    <p className="mt-1">{process.vehicle_id}</p>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-500">Última Atualização</label>
                    <p className="mt-1">{new Date(process.updated_at).toLocaleString('pt-BR')}</p>
                  </div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-lg font-semibold">Imagens do Veículo ({images.length})</h3>
                  {images.length > 0 && (
                    <button
                      onClick={() => openGallery(0)}
                      className="text-blue-600 hover:text-blue-800 text-sm"
                    >
                      Ver todas em tela cheia
                    </button>
                  )}
                </div>
                {images.length > 0 ? (
                  <div className="grid grid-cols-2 gap-3">
                    {images.map((image, index) => (
                      <div 
                        key={image.id} 
                        className="aspect-square bg-gray-100 rounded-lg overflow-hidden cursor-pointer"
                        onClick={() => openGallery(index)}
                      >
                        {image.image_url ? (
                          <img 
                            src={image.image_url} 
                            alt={image.description} 
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="mt-2">Nenhuma imagem adicionada</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <ImageGallery
        images={images}
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        initialIndex={galleryIndex}
      />
    </>
  )
}

export default ServiceDetailModal