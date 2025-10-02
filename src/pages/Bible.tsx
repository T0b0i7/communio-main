import { useState } from 'react';
import { BookOpen, Search, Calendar } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../components/Card';
import { mockBibleVerses } from '../data/mockData';

export default function Bible() {
  const [searchQuery, setSearchQuery] = useState('');
  const verseOfTheDay = mockBibleVerses[0];

  const readingPlans = [
    { title: 'Plan de lecture en 1 an', duration: '365 jours', description: 'Lire toute la Bible en un an' },
    { title: 'Évangiles en 40 jours', duration: '40 jours', description: 'Découvrir les quatre évangiles' },
    { title: 'Psaumes en 30 jours', duration: '30 jours', description: 'Méditer les psaumes' },
    { title: 'Nouveau Testament en 90 jours', duration: '90 jours', description: 'Parcourir le Nouveau Testament' }
  ];

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <BookOpen className="w-16 h-16 text-blue-600 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-800 mb-4">La Bible</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez la Parole de Dieu, méditez les Écritures et suivez un plan de lecture
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <Card className="mb-8">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                <h2 className="text-2xl font-bold">Verset du jour</h2>
              </CardHeader>
              <CardBody className="p-8">
                <p className="text-xl text-gray-700 italic leading-relaxed mb-4">
                  "{verseOfTheDay.text}"
                </p>
                <p className="text-right text-blue-600 font-semibold text-lg">
                  {verseOfTheDay.reference}
                </p>
              </CardBody>
            </Card>

            <Card>
              <CardHeader>
                <h2 className="text-2xl font-bold text-gray-800">Rechercher dans la Bible</h2>
              </CardHeader>
              <CardBody>
                <div className="relative mb-6">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Rechercher un verset, un livre, un thème..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-800">Versets populaires</h3>
                  {mockBibleVerses.map((verse) => (
                    <div key={verse.id} className="bg-slate-50 p-4 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer">
                      <p className="text-gray-700 mb-2 italic">"{verse.text}"</p>
                      <p className="text-blue-600 font-medium text-sm">{verse.reference}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <p className="text-gray-700">
                    <strong>Navigation :</strong> Explorez les 66 livres de la Bible, de la Genèse à l'Apocalypse
                  </p>
                </div>
              </CardBody>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-6 h-6 text-blue-600" />
                  <h2 className="text-xl font-bold text-gray-800">Plans de lecture</h2>
                </div>
              </CardHeader>
              <CardBody>
                <p className="text-gray-600 mb-4">
                  Choisissez un plan de lecture pour structurer votre étude biblique
                </p>
                <div className="space-y-4">
                  {readingPlans.map((plan, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 hover:shadow-md transition-all cursor-pointer">
                      <h3 className="font-semibold text-gray-800 mb-1">{plan.title}</h3>
                      <p className="text-sm text-blue-600 mb-2">{plan.duration}</p>
                      <p className="text-sm text-gray-600">{plan.description}</p>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>

            <Card className="mt-6">
              <CardHeader>
                <h3 className="font-semibold text-gray-800">Livres de la Bible</h3>
              </CardHeader>
              <CardBody>
                <div className="space-y-2">
                  <div>
                    <p className="font-medium text-gray-700 mb-2">Ancien Testament</p>
                    <p className="text-sm text-gray-600">39 livres</p>
                  </div>
                  <div className="border-t pt-2">
                    <p className="font-medium text-gray-700 mb-2">Nouveau Testament</p>
                    <p className="text-sm text-gray-600">27 livres</p>
                  </div>
                </div>
                <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Explorer tous les livres
                </button>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
