import { useState, useCallback } from 'react'

export default function MemberList({ members = [], onEdit, onDelete, onFilter, isAdmin }) {
  const [search, setSearch] = useState('')

  const handleSearchChange = useCallback((value) => {
    setSearch(value)
    const timeoutId = setTimeout(() => {
      onFilter({ search: value })
    }, 300)
    return () => clearTimeout(timeoutId)
  }, [onFilter])

  return (
    <div className="space-y-8">
      <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-200/50">
        <input
          type="text"
          placeholder="Rechercher un membre..."
          value={search}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="w-full px-6 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80 backdrop-blur-sm font-medium text-lg"
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {members?.length > 0 ? members.map(member => (
          <div key={member._id} className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300 hover:scale-105">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                {member.name?.charAt(0)?.toUpperCase()}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                <p className="text-sm text-gray-600">{member.email}</p>
              </div>
            </div>
            
            <div className="mb-6">
              <span className={`px-4 py-2 rounded-2xl text-sm font-semibold ${
                member.role === 'admin' 
                  ? 'bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 border border-purple-200' 
                  : 'bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800 border border-blue-200'
              }`}>
                {member.role === 'admin' ? '🔑 Admin' : '👤 Membre'}
              </span>
            </div>
            
            {member.createdAt && (
              <p className="text-sm text-gray-500 mb-6 p-3 bg-gray-50 rounded-xl border border-gray-200">
                Membre depuis: {new Date(member.createdAt).toLocaleDateString()}
              </p>
            )}
            
            {isAdmin && (
              <div className="flex gap-2 pt-4 border-t border-gray-100">
                <button 
                  onClick={() => onEdit(member)}
                  className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  Modifier
                </button>
                <button 
                  onClick={() => onDelete(member._id)}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  Supprimer
                </button>
              </div>
            )}
          </div>
        )) : (
          <div className="col-span-full text-center py-12">
            <div className="text-6xl mb-4">👥</div>
            <p className="text-gray-500 text-lg">Aucun membre trouvé</p>
            <p className="text-gray-400 text-sm">Ajoutez des membres à votre équipe</p>
          </div>
        )}
      </div>
    </div>
  )
}