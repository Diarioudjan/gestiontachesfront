export default function Landing({ onGetStarted }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-600 to-purple-800 flex items-center justify-center px-4">
      <div className="max-w-6xl mx-auto text-center text-white">
        {/* Hero Content */}
        <div className="mb-16">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Gestion des Tâches
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl mb-12 opacity-90 max-w-3xl mx-auto">
            Organisez votre équipe et gérez vos projets efficacement avec notre plateforme moderne
          </p>
        </div>
        
        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 lg:p-8 border border-white/20 hover:bg-white/20 transition-all duration-300">
            <div className="text-4xl lg:text-5xl mb-4">✅</div>
            <h3 className="text-xl lg:text-2xl font-semibold mb-3">Gestion des Tâches</h3>
            <p className="opacity-80 text-sm lg:text-base">Créez, assignez et suivez vos tâches facilement</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 lg:p-8 border border-white/20 hover:bg-white/20 transition-all duration-300">
            <div className="text-4xl lg:text-5xl mb-4">👥</div>
            <h3 className="text-xl lg:text-2xl font-semibold mb-3">Travail d'Équipe</h3>
            <p className="opacity-80 text-sm lg:text-base">Collaborez avec votre équipe en temps réel</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 lg:p-8 border border-white/20 hover:bg-white/20 transition-all duration-300">
            <div className="text-4xl lg:text-5xl mb-4">📊</div>
            <h3 className="text-xl lg:text-2xl font-semibold mb-3">Tableau de Bord</h3>
            <p className="opacity-80 text-sm lg:text-base">Visualisez vos statistiques et progrès</p>
          </div>
        </div>
        
        {/* CTA Button */}
        <button 
          onClick={onGetStarted}
          className="bg-white text-purple-600 px-8 py-4 lg:px-12 lg:py-5 rounded-full text-lg lg:text-xl font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-2xl"
        >
          Commencer Maintenant
        </button>
      </div>
    </div>
  )
}