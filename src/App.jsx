import { useState, useEffect } from 'react'
import TaskList from './components/TaskList'
import MemberList from './components/MemberList'
import UserList from './components/UserList'
import TaskModal from './components/TaskModal'
import MemberModal from './components/MemberModal'
import UserModal from './components/UserModal'
import Toast from './components/Toast'
import ConfirmModal from './components/ConfirmModal'
import Dashboard from './components/Dashboard'
import Landing from './components/Landing'
import Home from './components/Home'
import About from './components/About'
import api from './utils/api'
import './App.css'

function App() {
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState('landing')
  const [tasks, setTasks] = useState([])
  const [allTasks, setAllTasks] = useState([])
  const [members, setMembers] = useState([])
  const [allMembers, setAllMembers] = useState([])
  const [users, setUsers] = useState([])
  const [allUsers, setAllUsers] = useState([])
  const [showModal, setShowModal] = useState(null)
  const [editingItem, setEditingItem] = useState(null)
  const [filters, setFilters] = useState({})
  const [formData, setFormData] = useState({})
  const [toast, setToast] = useState(null)
  const [confirmModal, setConfirmModal] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) checkAuth()
  }, [])

  // Charger les données quand l'utilisateur change d'onglet
  useEffect(() => {
    if (!user) return

    if (activeTab === 'tasks') {
      loadTasks()
      // Charger les membres pour assignation dans les tâches
      loadMembers()
    } else if (activeTab === 'members' && user.role === 'admin') {
      loadMembers()
    } else if (activeTab === 'users' && user.role === 'admin') {
      loadUsers()
    }
  }, [user, activeTab, filters])

  // Charger les membres dès la connexion si vide
  useEffect(() => {
    if (user && members.length === 0) {
      loadMembers()
    }
  }, [user, members.length])

  // Normalize response helper
  const extractData = (response) => {
    // Retourne soit items array, soit object data, soit raw data
    if (!response) return null
    const d = response.data ?? response
    const dd = d.data ?? d
    if (dd == null) return []
    if (Array.isArray(dd)) return dd
    if (dd.items && Array.isArray(dd.items)) return dd.items
    // dd peut être un objet unique
    return dd
  }

  // Vérifie l'authentification et standardise l'objet user/member
  const checkAuth = async () => {
    try {
      let response
      try {
        response = await api.get('/auth/me')
      } catch (err) {
        // Essayer members/me
        response = await api.get('/members/me')
      }
      // Normaliser shape : user peut être dans response.data.data.user ou .member ou data.data
      const payload = response.data?.data ?? response.data ?? response
      const normalizedUser =
        payload?.user || payload?.member || payload?.memberData || payload
      // Make sure it has at least a name & role
      setUser({
        name: normalizedUser?.name || normalizedUser?.fullName || 'Utilisateur',
        role: normalizedUser?.role || 'member',
        ...normalizedUser
      })
    } catch (err) {
      localStorage.removeItem('token')
      setUser(null)
    }
  }

  const showToast = (message, type = 'info') => {
    setToast({ message, type })
    // auto close possible si tu veux
    setTimeout(() => setToast(null), 4500)
  }

  const login = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      let response
      try {
        response = await api.post('/auth/login', formData)
      } catch (authError) {
        response = await api.post('/members/login', formData)
      }

      const payload = response.data?.data ?? response.data ?? response
      const token = payload?.token || payload?.accessToken
      const normalizedUser =
        payload?.user || payload?.member || payload || {}

      if (token) localStorage.setItem('token', token)
      setUser({
        name: normalizedUser?.name || normalizedUser?.fullName || 'Utilisateur',
        role: normalizedUser?.role || 'member',
        ...normalizedUser
      })
      setFormData({})
      setActiveTab('dashboard')
      showToast('Connexion réussie !', 'success')
    } catch (err) {
      showToast(err?.response?.data?.message || 'Email ou mot de passe incorrect', 'error')
    } finally {
      setLoading(false)
    }
  }

  const register = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await api.post('/auth/register', formData)
      const payload = data?.data ?? data
      const token = payload?.token || payload?.accessToken
      const normalizedUser = payload?.user || payload || {}
      if (token) localStorage.setItem('token', token)
      setUser({
        name: normalizedUser?.name || normalizedUser?.fullName || 'Utilisateur',
        role: normalizedUser?.role || 'member',
        ...normalizedUser
      })
      setFormData({})
      setActiveTab('dashboard')
      showToast('Inscription réussie !', 'success')
    } catch (err) {
      showToast(err?.response?.data?.message || "Erreur d'inscription", 'error')
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
    setTasks([])
    setMembers([])
    setUsers([])
    setActiveTab('landing')
  }

  const loadTasks = async () => {
    try {
      // Toujours charger la liste complète comme base, certaines API n'acceptent pas les filtres
      const { data } = await api.get('/tasks')
      const items = extractData({ data })
      const base = Array.isArray(items) ? items : []
      setAllTasks(base)
      // Appliquer les filtres en local
      setTasks(applyTaskFilters(base, filters))
    } catch (err) {
      console.error('Erreur chargement tâches:', err)
      showToast('Impossible de charger les tâches', 'error')
    }
  }

  const loadMembers = async () => {
    try {
      // Charger sans filtres puis filtrer en local (compatibilité universelle)
      const response = await api.get('/members')
      const payload = response.data?.data ?? response.data ?? response
      const items = payload?.items || payload
      const base = Array.isArray(items) ? items : []
      setAllMembers(base)
      setMembers(applyMemberFilters(base, filters))
    } catch (err) {
      console.error('Erreur chargement membres', err)
      setMembers([])
    }
  }

  const loadUsers = async () => {
    const routes = [
      '/auth/users',
      '/users',
      '/admin/users',
      '/api/auth/users',
      '/api/users'
    ]

    for (const route of routes) {
      try {
        const response = await api.get(route)
        const payload = response.data?.data ?? response.data ?? response
        const items = payload?.items || payload?.users || payload
        const base = Array.isArray(items) ? items : [items].filter(Boolean)
        setAllUsers(base)
        setUsers(applyUserFilters(base, filters))
        return
      } catch (e2) {
        // essayer la route suivante
      }
    }

    console.error('Aucune route utilisateurs fonctionnelle')
    setUsers([])
  }

  // Filtrages locaux pour compatibilité si l'API n'applique pas les filtres
  const normalizeString = (s) => (s || '').toString().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')

  const applyTaskFilters = (items, f) => {
    const { search, status, priority } = f || {}
    return (items || []).filter((t) => {
      const matchesSearch = search
        ? [t?.title, t?.description, t?.assignee?.name]
            .map(normalizeString)
            .some((field) => field.includes(normalizeString(search)))
        : true
      const matchesStatus = status ? t?.status === status : true
      const matchesPriority = priority ? t?.priority === priority : true
      return matchesSearch && matchesStatus && matchesPriority
    })
  }

  const applyMemberFilters = (items, f) => {
    const { search } = f || {}
    if (!search) return items || []
    return (items || []).filter((m) => {
      return [m?.name, m?.email]
        .map(normalizeString)
        .some((field) => field.includes(normalizeString(search)))
    })
  }

  const applyUserFilters = (items, f) => {
    const { search } = f || {}
    if (!search) return items || []
    return (items || []).filter((u) => {
      return [u?.name, u?.email]
        .map(normalizeString)
        .some((field) => field.includes(normalizeString(search)))
    })
  }

  const saveTask = async (taskData) => {
    setLoading(true)
    try {
      if (taskData._id) {
        await api.put(`/tasks/${taskData._id}`, taskData)
        showToast('Tâche modifiée avec succès', 'success')
      } else {
        await api.post('/tasks', taskData)
        showToast('Tâche créée avec succès', 'success')
      }
      setShowModal(null)
      setEditingItem(null)
      await loadTasks()
    } catch (err) {
      showToast(err?.response?.data?.message || 'Erreur sauvegarde', 'error')
    } finally {
      setLoading(false)
    }
  }

  const saveMember = async (memberData) => {
    setLoading(true)
    try {
      if (memberData._id) {
        await api.put(`/members/${memberData._id}`, memberData)
        showToast('Membre modifié avec succès', 'success')
      } else {
        await api.post('/members', memberData)
        showToast('Membre créé avec succès', 'success')
      }
      setShowModal(null)
      setEditingItem(null)
      await loadMembers()
    } catch (err) {
      showToast(err?.response?.data?.message || 'Erreur sauvegarde', 'error')
    } finally {
      setLoading(false)
    }
  }

  const saveUser = async (userData) => {
    setLoading(true)
    try {
      if (userData._id) {
        // plusieurs API peuvent exposer users sous /auth/users
        await api.put(`/auth/users/${userData._id}`, userData)
        showToast('Utilisateur modifié avec succès', 'success')
      } else {
        await api.post('/auth/register', userData)
        showToast('Utilisateur créé avec succès', 'success')
      }
      setShowModal(null)
      setEditingItem(null)
      await loadUsers()
    } catch (err) {
      showToast(err?.response?.data?.message || 'Erreur sauvegarde', 'error')
    } finally {
      setLoading(false)
    }
  }

  const makeUserMember = async (userObj) => {
    setLoading(true)
    try {
      const memberData = {
        name: userObj.name || userObj.fullName || 'Nom',
        email: userObj.email,
        role: userObj.role || 'member',
        // mot de passe aléatoire (ajuster selon ta politique)
        password: Math.random().toString(36).slice(-8) + 'A1!'
      }
      await api.post('/members', memberData)
      showToast(`${memberData.name} est maintenant membre`, 'success')
      await loadMembers()
    } catch (err) {
      showToast(err?.response?.data?.message || 'Erreur conversion', 'error')
    } finally {
      setLoading(false)
    }
  }

  const deleteItem = (type, id) => {
    setConfirmModal({
      message: `Êtes-vous sûr de vouloir supprimer cet élément ?`,
      onConfirm: () => confirmDelete(type, id),
      onCancel: () => setConfirmModal(null)
    })
  }

  const confirmDelete = async (type, id) => {
    setConfirmModal(null)
    setLoading(true)
    try {
      // Mapping des routes pour éviter d'appeler /users si l'API attend /auth/users
      const endpoint = type === 'users' ? 'auth/users' : type
      await api.delete(`/${endpoint}/${id}`)

      if (type === 'tasks') await loadTasks()
      else if (type === 'members') await loadMembers()
      else if (type === 'users') await loadUsers()

      showToast('Suppression réussie', 'success')
    } catch (err) {
      console.error('Erreur suppression', err)
      showToast('Erreur lors de la suppression', 'error')
    } finally {
      setLoading(false)
    }
  }

  // UI part unchanged (ajustements mineurs pour sécurité/présence de user)
  if (!user) {
    if (activeTab === 'landing') {
      return <Landing onGetStarted={() => setActiveTab('login')} />
    }

    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 p-4">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl w-full max-w-md relative overflow-hidden">
          {/* Header avec bouton retour */}
          <div className="relative bg-gradient-to-r from-blue-500 to-purple-600 p-6 text-white">
            <button
              className="absolute top-4 left-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-200 shadow-lg"
              onClick={() => setActiveTab('landing')}
            >
              <span className="text-lg">←</span>
            </button>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-3xl">📋</span>
              </div>
              <h1 className="text-2xl font-bold">TaskFlow</h1>
              <p className="text-white/80 text-sm mt-1">Gestion des Tâches</p>
            </div>
          </div>

          {/* Onglets */}
          <div className="p-6">
            <div className="flex bg-gray-100 rounded-2xl p-1 mb-8">
              <button
                className={`flex-1 py-3 px-4 text-sm font-semibold rounded-xl transition-all duration-200 ${
                  activeTab === 'login'
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg transform scale-105'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                onClick={() => setActiveTab('login')}
              >
                Connexion
              </button>
              <button
                className={`flex-1 py-3 px-4 text-sm font-semibold rounded-xl transition-all duration-200 ${
                  activeTab === 'register'
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg transform scale-105'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                onClick={() => setActiveTab('register')}
              >
                Inscription
              </button>
            </div>

            {activeTab === 'login' ? (
              <form onSubmit={login} className="space-y-6">
                <div className="space-y-4">
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="Adresse email"
                      value={formData.email || ''}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-gray-900 placeholder-gray-500 bg-white/80 backdrop-blur-sm"
                      required
                    />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                      <span className="text-gray-400">📧</span>
                    </div>
                  </div>
                  <div className="relative">
                    <input
                      type="password"
                      placeholder="Mot de passe"
                      value={formData.password || ''}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-gray-900 placeholder-gray-500 bg-white/80 backdrop-blur-sm"
                      required
                    />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                      <span className="text-gray-400">🔒</span>
                    </div>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none disabled:shadow-none"
                >
                  {loading ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Connexion...</span>
                    </div>
                  ) : (
                    'Se connecter'
                  )}
                </button>
              </form>
            ) : (
              <form onSubmit={register} className="space-y-6">
                <div className="space-y-4">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Nom complet"
                      value={formData.name || ''}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-gray-900 placeholder-gray-500 bg-white/80 backdrop-blur-sm"
                      required
                    />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                      <span className="text-gray-400">👤</span>
                    </div>
                  </div>
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="Adresse email"
                      value={formData.email || ''}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-gray-900 placeholder-gray-500 bg-white/80 backdrop-blur-sm"
                      required
                    />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                      <span className="text-gray-400">📧</span>
                    </div>
                  </div>
                  <div className="relative">
                    <input
                      type="password"
                      placeholder="Mot de passe"
                      value={formData.password || ''}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-gray-900 placeholder-gray-500 bg-white/80 backdrop-blur-sm"
                      required
                    />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                      <span className="text-gray-400">🔒</span>
                    </div>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none disabled:shadow-none"
                >
                  {loading ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Inscription...</span>
                    </div>
                  ) : (
                    "S'inscrire"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    )
  }

  // Main app UI (inchangé)
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      <header className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 shadow-xl border-b border-blue-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">📋</span>
              </div>
              <h1 className="text-3xl font-bold text-white tracking-tight">TaskFlow</h1>
            </div>
            <div className="flex items-center space-x-6">
              <div className="hidden sm:flex items-center space-x-4 bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-4 border border-white/20">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center shadow-md">
                  <span className="text-lg font-bold text-white">{user.name?.charAt(0)?.toUpperCase()}</span>
                </div>
                <div className="text-white">
                  <p className="text-base font-semibold">{user.name}</p>
                  <p className="text-sm opacity-80 capitalize">{user.role}</p>
                </div>
              </div>
              <button
                onClick={logout}
                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-8 py-4 rounded-2xl text-sm font-semibold transition-all duration-200 border border-white/20 hover:border-white/30 hover:shadow-lg ml-2"
              >
                Déconnexion
              </button>
            </div>
          </div>
        </div>
      </header>

      <nav className="bg-white/80 backdrop-blur-sm shadow-lg border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 py-2">
            
            <button
              className={`px-6 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 flex items-center space-x-2 ${
                activeTab === 'home'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg transform scale-105'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
              onClick={() => setActiveTab('home')}
            >
              <span className="text-lg">🏠</span>
              <span className="hidden sm:inline">Accueil</span>
            </button>
            
            <button
              className={`px-6 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 flex items-center space-x-2 ${
                activeTab === 'dashboard'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg transform scale-105'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
              onClick={() => setActiveTab('dashboard')}
            >
              <span className="text-lg">📊</span>
              <span className="hidden sm:inline">Tableau de bord</span>
            </button>
            <button
              className={`px-6 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 flex items-center space-x-2 ${
                activeTab === 'tasks'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg transform scale-105'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
              onClick={() => setActiveTab('tasks')}
            >
              <span className="text-lg">✅</span>
              <span className="hidden sm:inline">Tâches</span>
            </button>
            {user.role === 'admin' && (
              <>
                <button
                  className={`px-6 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 flex items-center space-x-2 ${
                    activeTab === 'members'
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg transform scale-105'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                  onClick={() => setActiveTab('members')}
                >
                  <span className="text-lg">👥</span>
                  <span className="hidden sm:inline">Membres</span>
                </button>
                <button
                  className={`px-6 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 flex items-center space-x-2 ${
                    activeTab === 'users'
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg transform scale-105'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                  onClick={() => setActiveTab('users')}
                >
                  <span className="text-lg">👤</span>
                  <span className="hidden sm:inline">Utilisateurs</span>
                </button>
              </>
            )}
            <button
              className={`ml-auto px-6 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 flex items-center space-x-2 ${
                activeTab === 'about'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg transform scale-105'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
              onClick={() => setActiveTab('about')}
            >
              <span className="text-lg">ℹ️</span>
              <span className="hidden sm:inline">À propos</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'home' ? (
          <Home />
        ) : activeTab === 'about' ? (
          <About />
        ) : activeTab === 'dashboard' ? (
          <Dashboard tasks={tasks} members={members} />
        ) : activeTab === 'tasks' ? (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Gestion des Tâches</h2>
                <p className="text-gray-600 mt-1">Organisez et suivez vos tâches efficacement</p>
              </div>
              <button
                onClick={() => { setShowModal('task'); setEditingItem(null) }}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-200 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <span className="text-xl">+</span>
                <span>Nouvelle Tâche</span>
              </button>
            </div>
            <TaskList
              tasks={tasks}
              members={members}
              onEdit={(task) => { setShowModal('task'); setEditingItem(task) }}
              onDelete={(id) => deleteItem('tasks', id)}
              onFilter={setFilters}
              canEdit={true}
            />
          </div>
        ) : activeTab === 'members' && user.role === 'admin' ? (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Gestion des Membres</h2>
                <p className="text-gray-600 mt-1">Gérez les membres de votre équipe</p>
              </div>
              <button
                onClick={() => { setShowModal('member'); setEditingItem(null) }}
                className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-200 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <span className="text-xl">+</span>
                <span>Nouveau Membre</span>
              </button>
            </div>
            <MemberList
              members={members}
              onEdit={(member) => { setShowModal('member'); setEditingItem(member) }}
              onDelete={(id) => deleteItem('members', id)}
              onFilter={setFilters}
              isAdmin={true}
              canView={true}
            />
          </div>
        ) : activeTab === 'users' && user.role === 'admin' ? (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Utilisateurs</h2>
                <p className="text-gray-600 mt-1">Gérez les utilisateurs de la plateforme</p>
              </div>
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 px-6 py-3 rounded-2xl border border-blue-200">
                <p className="text-sm font-semibold text-gray-700">
                  {users.length} utilisateur{users.length > 1 ? 's' : ''} inscrit{users.length > 1 ? 's' : ''}
                </p>
              </div>
            </div>
            <UserList
              users={users}
              onMakeMember={makeUserMember}
              onFilter={setFilters}
              isAdmin={true}
            />
          </div>
        ) : null}
      </main>

      {showModal === 'task' && (
        <TaskModal
          task={editingItem}
          members={members}
          onSave={saveTask}
          onClose={() => setShowModal(null)}
        />
      )}

      {showModal === 'member' && (
        <MemberModal
          member={editingItem}
          onSave={saveMember}
          onClose={() => setShowModal(null)}
        />
      )}

      {showModal === 'user' && (
        <UserModal
          user={editingItem}
          onSave={saveUser}
          onClose={() => setShowModal(null)}
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {confirmModal && (
        <ConfirmModal
          message={confirmModal.message}
          onConfirm={confirmModal.onConfirm}
          onCancel={confirmModal.onCancel}
        />
      )}

      {loading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-2xl flex items-center space-x-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            <span className="text-gray-700 font-semibold">Chargement...</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
