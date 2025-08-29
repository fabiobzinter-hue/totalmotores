import React, { useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'

interface CalendarEvent {
  id: string
  title: string
  date: Date
  vehicle: string
  status: string
}

const ServiceCalendar: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  // Dados simulados de eventos
  // Em uma implementação real, isso viria de uma tabela no banco de dados
  const events: CalendarEvent[] = [
    {
      id: '1',
      title: 'Revisão do Motor',
      date: new Date(new Date().setDate(new Date().getDate() + 2)),
      vehicle: 'ABC-1234',
      status: 'agendado'
    },
    {
      id: '2',
      title: 'Troca de Óleo',
      date: new Date(new Date().setDate(new Date().getDate() + 5)),
      vehicle: 'XYZ-5678',
      status: 'agendado'
    },
    {
      id: '3',
      title: 'Retífica Completa',
      date: new Date(new Date().setDate(new Date().getDate() - 1)),
      vehicle: 'DEF-9012',
      status: 'concluido'
    }
  ]

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay()
  }

  const renderCalendar = () => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    const daysInMonth = getDaysInMonth(year, month)
    const firstDayOfMonth = getFirstDayOfMonth(year, month)
    
    const days = []
    
    // Dias vazios no início do mês
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="h-24 border border-gray-200"></div>)
    }
    
    // Dias do mês
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day)
      const dayEvents = events.filter(event => 
        event.date.getDate() === day &&
        event.date.getMonth() === month &&
        event.date.getFullYear() === year
      )
      
      const isToday = date.toDateString() === new Date().toDateString()
      const isSelected = selectedDate?.toDateString() === date.toDateString()
      
      days.push(
        <div 
          key={day} 
          className={`h-24 border border-gray-200 p-1 cursor-pointer ${
            isToday ? 'bg-blue-50' : ''
          } ${isSelected ? 'ring-2 ring-blue-500' : ''}`}
          onClick={() => setSelectedDate(date)}
        >
          <div className={`text-sm font-medium ${
            isToday ? 'text-blue-600' : 'text-gray-900'
          }`}>
            {day}
          </div>
          <div className="mt-1 space-y-1">
            {dayEvents.slice(0, 2).map(event => (
              <div 
                key={event.id} 
                className={`text-xs p-1 rounded truncate ${
                  event.status === 'concluido' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-blue-100 text-blue-800'
                }`}
              >
                {event.title}
              </div>
            ))}
            {dayEvents.length > 2 && (
              <div className="text-xs text-gray-500">
                +{dayEvents.length - 2} mais
              </div>
            )}
          </div>
        </div>
      )
    }
    
    return days
  }

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev)
      newDate.setMonth(prev.getMonth() + (direction === 'prev' ? -1 : 1))
      return newDate
    })
  }

  const getMonthName = (date: Date) => {
    return date.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
  }

  const getDayName = (dayIndex: number) => {
    const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
    return days[dayIndex]
  }

  const selectedDateEvents = selectedDate 
    ? events.filter(event => 
        event.date.toDateString() === selectedDate.toDateString()
      )
    : []

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold">Calendário de Serviços</h3>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigateMonth('prev')}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <ChevronLeftIcon className="h-5 w-5 text-gray-600" />
          </button>
          <h4 className="text-lg font-medium">
            {getMonthName(currentDate)}
          </h4>
          <button
            onClick={() => navigateMonth('next')}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <ChevronRightIcon className="h-5 w-5 text-gray-600" />
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-7 gap-0 mb-2">
        {[0, 1, 2, 3, 4, 5, 6].map(day => (
          <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
            {getDayName(day)}
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-7 gap-0">
        {renderCalendar()}
      </div>
      
      {selectedDate && (
        <div className="mt-6">
          <h4 className="text-md font-medium mb-3">
            Serviços em {selectedDate.toLocaleDateString('pt-BR')}
          </h4>
          {selectedDateEvents.length > 0 ? (
            <div className="space-y-2">
              {selectedDateEvents.map(event => (
                <div 
                  key={event.id} 
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <div className="font-medium">{event.title}</div>
                    <div className="text-sm text-gray-600">Veículo: {event.vehicle}</div>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    event.status === 'concluido' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {event.status === 'concluido' ? 'Concluído' : 'Agendado'}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-4 text-gray-500">
              Nenhum serviço agendado para esta data
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default ServiceCalendar