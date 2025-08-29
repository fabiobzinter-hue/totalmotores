import React, { useState } from 'react'
import { supabase } from '../supabaseClient'

interface ImageUploaderProps {
  onUploadComplete: (url: string) => void
  serviceId: string
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onUploadComplete, serviceId }) => {
  const [uploading, setUploading] = useState(false)
  const [file, setFile] = useState<File | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0])
    }
  }

  const handleUpload = async () => {
    if (!file) return

    setUploading(true)
    
    try {
      // Criar um nome único para o arquivo
      const fileExt = file.name.split('.').pop()
      const fileName = `${serviceId}/${Math.random()}.${fileExt}`
      
      // Upload para o Supabase Storage
      const { data, error } = await supabase.storage
        .from('service-images')
        .upload(fileName, file)
      
      if (error) {
        throw error
      }
      
      // Obter a URL pública da imagem
      const { data: { publicUrl } } = supabase.storage
        .from('service-images')
        .getPublicUrl(fileName)
      
      // Chamar callback com a URL da imagem
      onUploadComplete(publicUrl)
      
      // Limpar o arquivo selecionado
      setFile(null)
    } catch (error) {
      console.error('Erro ao fazer upload:', error)
      alert('Erro ao fazer upload da imagem. Por favor, tente novamente.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="image-uploader">
      <div className="flex items-center space-x-2">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          disabled={uploading}
          className="block w-full text-sm text-gray-500
            file:mr-4 file:py-2 file:px-4
            file:rounded-full file:border-0
            file:text-sm file:font-semibold
            file:bg-blue-50 file:text-blue-700
            hover:file:bg-blue-100"
        />
        <button
          onClick={handleUpload}
          disabled={!file || uploading}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {uploading ? 'Enviando...' : 'Enviar'}
        </button>
      </div>
    </div>
  )
}

export default ImageUploader