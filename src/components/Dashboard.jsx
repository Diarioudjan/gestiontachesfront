import { useMemo } from 'react'

export default function Dashboard({ tasks = [], members = [] }) {
  const stats = useMemo(() => {
    const taskStats = tasks.reduce((acc, task) => {
      acc.totalTasks++
      if (task.status === 'terminée') acc.completedTasks++
      else if (task.status === 'en_cours') acc.inProgressTasks++
      else if (task.status === 'A_faire') acc.pendingTasks++
      if (task.priority === 'elevée') acc.highPriorityTasks++
      return acc
    }, {
      totalTasks: 0,
      completedTasks: 0,
      inProgressTasks: 0,
      pendingTasks: 0,
      highPriorityTasks: 0
    })
    
    return {
      ...taskStats,
      totalMembers: members.length
    }
  }, [tasks, members])

  const completionRate = stats.totalTasks > 0 ? Math.round((stats.completedTasks / stats.totalTasks) * 100) : 0

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">📊 Tableau de bord</h2>
          <p className="text-gray-600 mt-1">Vue d'ensemble de votre activité</p>
        </div>
        <div className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-2xl border border-gray-200 shadow-sm">
          <div className="text-sm text-gray-600">
            <span className="font-medium">Dernière mise à jour:</span> {new Date().toLocaleDateString()}
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Tâches totales</p>
              <p className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{stats.totalTasks}</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl shadow-md">
              <span className="text-3xl">📝</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Terminées</p>
              <p className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">{stats.completedTasks}</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl shadow-md">
              <span className="text-3xl">✅</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">En cours</p>
              <p className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">{stats.inProgressTasks}</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl shadow-md">
              <span className="text-3xl">⏳</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">À faire</p>
              <p className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">{stats.pendingTasks}</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-orange-100 to-amber-100 rounded-2xl shadow-md">
              <span className="text-3xl">🕰️</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Membres</p>
              <p className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">{stats.totalMembers}</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl shadow-md">
              <span className="text-3xl">👥</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Priorité élevée</p>
              <p className="text-4xl font-bold bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">{stats.highPriorityTasks}</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-red-100 to-rose-100 rounded-2xl shadow-md">
              <span className="text-3xl">⚠️</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-gray-200/50">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">📈 Taux de completion</h3>
          <div className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">{completionRate}%</div>
        </div>
        <div className="w-full bg-gray-200/50 rounded-full h-6 mb-4 shadow-inner">
          <div 
            className="bg-gradient-to-r from-green-400 via-emerald-500 to-green-600 h-6 rounded-full transition-all duration-1000 ease-out shadow-lg" 
            style={{width: `${completionRate}%`}}
          ></div>
        </div>
        <p className="text-gray-600 text-center">
          <span className="font-semibold text-green-600">{stats.completedTasks}</span> tâches terminées sur <span className="font-semibold text-gray-700">{stats.totalTasks}</span> au total
        </p>
      </div>
    </div>
  )
}