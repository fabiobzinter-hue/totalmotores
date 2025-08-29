import React, { useState } from 'react'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <div className="bg-white shadow-xl rounded-lg p-8 max-w-2xl w-full">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">Totalmotores</h1>
        <p className="text-center text-gray-600 mb-8">Sistema de Gestão para Retífica de Motores</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-blue-100 p-4 rounded-lg">
            <h2 className="font-semibold text-blue-800 mb-2">Veículos</h2>
            <p className="text-3xl font-bold text-blue-600">23</p>
          </div>
          <div className="bg-green-100 p-4 rounded-lg">
            <h2 className="font-semibold text-green-800 mb-2">Serviços</h2>
            <p className="text-3xl font-bold text-green-600">15</p>
          </div>
        </div>
        
        <div className="flex justify-center">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Acessar Dashboard
          </button>
        </div>
      </div>
      
      <footer className="mt-8 text-center text-gray-500 text-sm">
        <p>Totalmotores © 2025 - Sistema de Gestão para Retífica de Motores</p>
      </footer>
    </div>
  )
}

export default App