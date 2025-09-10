import { useState, useCallback } from 'react'

export default function TaskList({ tasks = [], onEdit, onDelete, onFilter }) {
  const [filters, setFilters] = useState({})

  const handleFilterChange = useCallback((key, value) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    
    if (key === 'search') {
      const timeoutId = setTimeout(() => {
        onFilter(newFilters)
      }, 300)
      return () => clearTimeout(timeoutId)
    } else {
      onFilter(newFilters)
    }
  }, [filters, onFilter])

  return (
    <div className="space-y-8">
      <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-200/50">
        <div className="flex flex-col lg:flex-row gap-4">
          <select 
            value={filters.status || ''} 
            onChange={(e) => handleFilterChange('status', e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80 backdrop-blur-sm font-medium"
          >
            <option value="">Tous les statuts</option>
            <option value="A_faire">À faire</option>
            <option value="en_cours">En cours</option>
            <option value="terminée">Terminée</option>
          </select>
          <select 
            value={filters.priority || ''} 
            onChange={(e) => handleFilterChange('priority', e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80 backdrop-blur-sm font-medium"
          >
            <option value="">Toutes priorités</option>
            <option value="faible">Faible</option>
            <option value="moyenne">Moyenne</option>
            <option value="elevée">Élevée</option>
          </select>
          <input
            type="text"
            placeholder="Rechercher une tâche..."
            value={filters.search || ''}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            className="flex-1 min-w-64 px-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80 backdrop-blur-sm font-medium"
          />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tasks?.length > 0 ? tasks.map(task => {
          const statusColors = {
            'A_faire': 'bg-gradient-to-r from-orange-100 to-amber-100 text-orange-800 border border-orange-200',
            'en_cours': 'bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800 border border-blue-200',
            'terminée': 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 border border-green-200'
          }
          const priorityColors = {
            'faible': 'bg-gradient-to-r from-gray-100 to-slate-100 text-gray-800 border border-gray-200',
            'moyenne': 'bg-gradient-to-r from-yellow-100 to-amber-100 text-yellow-800 border border-yellow-200',
            'elevée': 'bg-gradient-to-r from-red-100 to-rose-100 text-red-800 border border-red-200'
          }
          
          return (
            <div key={task._id} className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-900 line-clamp-2">
                  {task?.title || 'Sans titre'}
                </h3>
              </div>
              
              <p className="text-gray-600 text-sm mb-6 line-clamp-3 leading-relaxed">
                {task?.description || 'Aucune description'}
              </p>
              
              <div className="flex flex-wrap gap-3 mb-6">
                <span className={`px-4 py-2 rounded-2xl text-xs font-semibold ${statusColors[task.status] || 'bg-gray-100 text-gray-800'}`}>
                  {task.status?.replace('_', ' ')}
                </span>
                <span className={`px-4 py-2 rounded-2xl text-xs font-semibold ${priorityColors[task.priority] || 'bg-gray-100 text-gray-800'}`}>
                  {task.priority}
                </span>
              </div>
              
              {task?.assignee?.name && (
                <div className="flex items-center space-x-2 mb-3 p-3 bg-blue-50 rounded-xl border border-blue-200">
                  <span className="text-lg">👤</span>
                  <span className="text-sm text-gray-700">
                    Assigné à: <span className="font-semibold text-blue-700">{task.assignee.name}</span>
                  </span>
                </div>
              )}
              
              {task?.dueDate && (
                <div className="flex items-center space-x-2 mb-6 p-3 bg-purple-50 rounded-xl border border-purple-200">
                  <span className="text-lg">📅</span>
                  <span className="text-sm text-gray-700">
                    Échéance: <span className="font-semibold text-purple-700">{new Date(task.dueDate).toLocaleDateString()}</span>
                  </span>
                </div>
              )}
              
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button 
                  onClick={() => onEdit(task)}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Modifier
                </button>
                <button 
                  onClick={() => onDelete(task._id)}
                  className="flex-1 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Supprimer
                </button>
              </div>
            </div>
          )
        }) : (
          <div className="col-span-full text-center py-16">
            <div className="text-8xl mb-6">📋</div>
            <h3 className="text-2xl font-bold text-gray-700 mb-2">Aucune tâche trouvée</h3>
            <p className="text-gray-500 text-lg">Créez votre première tâche pour commencer</p>
          </div>
        )}
      </div>
    </div>
  )
}