import { useState, useCallback } from 'react'

export default function UserList({ users = [], onFilter, onMakeMember, isAdmin }) {
  const [search, setSearch] = useState('')

  const handleSearchChange = useCallback((value) => {
    setSearch(value)
    const timeoutId = setTimeout(() => {
      onFilter({ search: value })
    }, 300)
    return () => clearTimeout(timeoutId)
  }, [onFilter])

  return (
    <div className="space-y-6">
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <input
          type="text"
          placeholder="Rechercher un utilisateur..."
          value={search}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users?.length > 0 ? users.map(user => (
          <div key={user._id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                {user.name?.charAt(0)?.toUpperCase()}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{user.name}</h3>
                <p className="text-sm text-gray-600">{user.email}</p>
              </div>
            </div>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Rôle:</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  user.role === 'admin' 
                    ? 'bg-purple-100 text-purple-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {user.role}
                </span>
              </div>
              
              {user.createdAt && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Inscrit le:</span>
                  <span className="text-sm font-medium text-gray-700">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </span>
                </div>
              )}
            </div>
            
            {isAdmin && onMakeMember && (
              <div className="pt-4 border-t border-gray-100">
                <button 
                  onClick={() => onMakeMember(user)}
                  className="w-full bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center space-x-2"
                >
                  <span>👥</span>
                  <span>Faire Membre</span>
                </button>
              </div>
            )}
          </div>
        )) : (
          <div className="col-span-full text-center py-12">
            <div className="text-6xl mb-4">👤</div>
            <p className="text-gray-500 text-lg">Aucun utilisateur trouvé</p>
            <p className="text-gray-400 text-sm">Les utilisateurs inscrits apparaîtront ici</p>
          </div>
        )}
      </div>
    </div>
  )
}