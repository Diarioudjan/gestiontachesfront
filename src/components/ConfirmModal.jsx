import { useEffect } from 'react'

export default function ConfirmModal({ message, onConfirm, onCancel }) {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onCancel()
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [onCancel])

  return (
    <div className="modal" role="dialog" aria-labelledby="confirm-title" aria-describedby="confirm-message">
      <div className="modal-content confirm-modal">
        <h3 id="confirm-title">Confirmation</h3>
        <p id="confirm-message">{message}</p>
        <div className="modal-actions">
          <button onClick={onConfirm} className="btn-danger">Confirmer</button>
          <button onClick={onCancel} autoFocus>Annuler</button>
        </div>
      </div>
    </div>
  )
}