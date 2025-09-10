export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
        À propos de TaskFlow
      </h1>
      <div className="space-y-4 text-gray-700">
        <p>
          TaskFlow est une application moderne de gestion de tâches et d'équipe. Elle vous aide à planifier,
          prioriser et suivre l'avancement de vos projets.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Créer, éditer et organiser les tâches avec priorités et échéances</li>
          <li>Assigner les tâches aux membres et suivre la charge</li>
          <li>Visualiser les indicateurs clés dans un tableau de bord</li>
          <li>Rechercher rapidement dans chaque section</li>
        </ul>
        <div className="bg-purple-50 border border-purple-200 p-4 rounded-xl">
          <p className="font-semibold text-purple-800">Roadmap courte</p>
          <ul className="list-disc pl-6 text-purple-900 mt-2 space-y-1">
            <li>Commentaires et pièces jointes sur les tâches</li>
            <li>Notifications d'échéance et rappels</li>
            <li>Rapports exportables (PDF/CSV)</li>
          </ul>
        </div>
      </div>
    </div>
  )
}


