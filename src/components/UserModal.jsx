import { useState, useEffect, useCallback } from 'react'

export default function UserModal({ user, onSave, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'member',
    password: ''
  })

  const handleInputChange = useCallback((field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }, [])

  useEffect(() => {
    if (user) {
      setFormData({
        ...user,
        password: '' // Ne pas pré-remplir le mot de passe
      })
    }
  }, [user])

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.name.trim() || !formData.email.trim()) {
      alert('Nom et email requis')
      return
    }
    
    if (!user && !formData.password.trim()) {
      alert('Mot de passe requis pour un nouvel utilisateur')
      return
    }
    
    onSave(formData)
  }

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>{user?._id ? 'Modifier' : 'Nouvel'} Utilisateur</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nom"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            required
          />
          <select
            value={formData.role}
            onChange={(e) => handleInputChange('role', e.target.value)}
          >
            <option value="member">Membre</option>
            <option value="admin">Admin</option>
          </select>
          <input
            type="password"
            placeholder={user?._id ? "Nouveau mot de passe (optionnel)" : "Mot de passe"}
            value={formData.password}
            onChange={(e) => handleInputChange('password', e.target.value)}
            required={!user?._id}
          />
          <div className="modal-actions">
            <button type="submit">Sauvegarder</button>
            <button type="button" onClick={onClose}>Annuler</button>
          </div>
        </form>
      </div>
    </div>
  )
}