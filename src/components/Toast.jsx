import { useState, useEffect } from 'react'

export default function Toast({ message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose()
    }, 4000)
    return () => clearTimeout(timer)
  }, [onClose])

  const getToastStyles = () => {
    switch (type) {
      case 'success':
        return 'bg-gradient-to-r from-green-500 to-emerald-600 text-white border-green-400'
      case 'error':
        return 'bg-gradient-to-r from-red-500 to-rose-600 text-white border-red-400'
      case 'warning':
        return 'bg-gradient-to-r from-yellow-500 to-orange-600 text-white border-yellow-400'
      default:
        return 'bg-gradient-to-r from-blue-500 to-purple-600 text-white border-blue-400'
    }
  }

  const getIcon = () => {
    switch (type) {
      case 'success':
        return '✅'
      case 'error':
        return '❌'
      case 'warning':
        return '⚠️'
      default:
        return 'ℹ️'
    }
  }

  return (
    <div className={`fixed top-4 right-4 z-50 max-w-sm w-full mx-4 ${getToastStyles()} rounded-2xl shadow-2xl border-2 backdrop-blur-sm transform transition-all duration-300 ease-in-out animate-slide-in`}>
      <div className="flex items-center p-4">
        <div className="flex-shrink-0 mr-3">
          <span className="text-xl">{getIcon()}</span>
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold leading-relaxed">{message}</p>
        </div>
        <button 
          onClick={onClose}
          className="flex-shrink-0 ml-3 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-200"
        >
          <span className="text-white font-bold text-lg">&times;</span>
        </button>
      </div>
    </div>
  )
}