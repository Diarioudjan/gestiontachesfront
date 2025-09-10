export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Bienvenue sur TaskFlow
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Planifiez, priorisez et suivez le travail de votre équipe.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <FeatureCard emoji="✅" title="Tâches" desc="Créez, assignez, commentez et suivez vos tâches." />
        <FeatureCard emoji="👥" title="Membres" desc="Invitez, organisez et administrez votre équipe." />
        <FeatureCard emoji="📊" title="Tableau de bord" desc="Visualisez l'avancement et les priorités clés." />
      </div>

      <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-200/50">
        <h2 className="text-2xl font-bold mb-3">Astuce rapide</h2>
        <p className="text-gray-700">
          Utilisez la barre de recherche dans chaque section pour filtrer rapidement vos données.
        </p>
      </div>
    </div>
  )
}

function FeatureCard({ emoji, title, desc }) {
  return (
    <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-200/50">
      <div className="text-4xl mb-3">{emoji}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </div>
  )
}


