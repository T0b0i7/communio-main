import { Users, Mail, Clock, MapPin } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../components/Card';
import { mockCommunities } from '../data/mockData';

export default function Communities() {
  const categoryColors: Record<string, string> = {
    jeunes: 'bg-green-100 text-green-800',
    chorale: 'bg-purple-100 text-purple-800',
    scouts: 'bg-orange-100 text-orange-800',
    priere: 'bg-blue-100 text-blue-800'
  };

  const categories = [
    { name: 'Tous', value: 'all' },
    { name: 'Jeunes', value: 'jeunes' },
    { name: 'Chorales', value: 'chorale' },
    { name: 'Scouts', value: 'scouts' },
    { name: 'Prière', value: 'priere' }
  ];

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Users className="w-16 h-16 text-blue-600 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Communautés</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Rejoignez une communauté chrétienne et vivez votre foi en groupe
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.value}
              className="px-6 py-2 rounded-full bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-colors font-medium"
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockCommunities.map((community) => (
            <Card key={community.id} className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <h2 className="text-xl font-bold text-gray-800 flex-1">{community.name}</h2>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[community.category] || 'bg-gray-100 text-gray-800'}`}>
                    {community.category}
                  </span>
                </div>
              </CardHeader>
              <CardBody>
                <p className="text-gray-600 mb-4">{community.description}</p>

                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-sm">
                    <Clock className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span className="text-gray-700">
                      {community.meeting_day} à {community.meeting_time}
                    </span>
                  </div>

                  {community.contact_email && (
                    <div className="flex items-center space-x-3 text-sm">
                      <Mail className="w-4 h-4 text-blue-600 flex-shrink-0" />
                      <a
                        href={`mailto:${community.contact_email}`}
                        className="text-blue-600 hover:underline truncate"
                      >
                        {community.contact_email}
                      </a>
                    </div>
                  )}

                  {community.parish_id && (
                    <div className="flex items-center space-x-3 text-sm">
                      <MapPin className="w-4 h-4 text-blue-600 flex-shrink-0" />
                      <span className="text-gray-700">Paroisse rattachée</span>
                    </div>
                  )}
                </div>

                <button className="w-full mt-6 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                  Rejoindre
                </button>
              </CardBody>
            </Card>
          ))}
        </div>

        <div className="mt-16">
          <Card>
            <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
              <h2 className="text-2xl font-bold">Créer votre communauté</h2>
            </CardHeader>
            <CardBody>
              <p className="text-gray-600 mb-6">
                Vous souhaitez créer une nouvelle communauté dans votre paroisse ?
                Contactez-nous pour en savoir plus sur les démarches à suivre.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl font-bold text-blue-600">1</span>
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">Définir le projet</h3>
                  <p className="text-sm text-gray-600">Préciser l'objectif et le public visé</p>
                </div>
                <div className="text-center">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl font-bold text-blue-600">2</span>
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">Obtenir l'accord</h3>
                  <p className="text-sm text-gray-600">Présenter le projet à votre curé</p>
                </div>
                <div className="text-center">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl font-bold text-blue-600">3</span>
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">Lancer l'activité</h3>
                  <p className="text-sm text-gray-600">Communiquer et accueillir les membres</p>
                </div>
              </div>
              <div className="text-center mt-8">
                <a
                  href="#contact"
                  className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                >
                  Nous contacter
                </a>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
