import { Calendar, MapPin, Clock } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../components/Card';
import { mockEvents } from '../data/mockData';

export default function Events() {
  const categoryColors: Record<string, string> = {
    liturgique: 'bg-blue-100 text-blue-800',
    culturel: 'bg-purple-100 text-purple-800',
    spirituel: 'bg-green-100 text-green-800',
    caritatif: 'bg-orange-100 text-orange-800'
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const categories = [
    { name: 'Tous', value: 'all' },
    { name: 'Liturgique', value: 'liturgique' },
    { name: 'Culturel', value: 'culturel' },
    { name: 'Spirituel', value: 'spirituel' },
    { name: 'Caritatif', value: 'caritatif' }
  ];

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Calendar className="w-16 h-16 text-blue-600 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Agenda</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez tous les événements liturgiques et paroissiaux à venir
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {mockEvents.map((event) => (
            <Card key={event.id} className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <h2 className="text-2xl font-bold text-gray-800 flex-1">{event.title}</h2>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[event.category] || 'bg-gray-100 text-gray-800'}`}>
                    {event.category}
                  </span>
                </div>
              </CardHeader>
              <CardBody>
                <p className="text-gray-600 mb-4">{event.description}</p>

                <div className="space-y-3 mb-4">
                  <div className="flex items-start space-x-3">
                    <Clock className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-gray-800 font-medium">Date et heure</p>
                      <p className="text-gray-600 text-sm capitalize">{formatDate(event.event_date)}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-gray-800 font-medium">Lieu</p>
                      <p className="text-gray-600 text-sm">{event.location}</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                    S'inscrire
                  </button>
                  <button className="px-4 py-2 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium">
                    Partager
                  </button>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>

        <div className="mt-16">
          <Card>
            <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
              <h2 className="text-2xl font-bold">Calendrier liturgique</h2>
            </CardHeader>
            <CardBody>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <p className="text-3xl font-bold text-blue-600 mb-2">20 Avr</p>
                  <p className="font-semibold text-gray-800">Dimanche de Pâques</p>
                  <p className="text-sm text-gray-600 mt-1">Résurrection du Seigneur</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <p className="text-3xl font-bold text-purple-600 mb-2">29 Mai</p>
                  <p className="font-semibold text-gray-800">Ascension</p>
                  <p className="text-sm text-gray-600 mt-1">Montée au Ciel</p>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <p className="text-3xl font-bold text-green-600 mb-2">8 Juin</p>
                  <p className="font-semibold text-gray-800">Pentecôte</p>
                  <p className="text-sm text-gray-600 mt-1">Don de l'Esprit Saint</p>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <p className="text-3xl font-bold text-yellow-600 mb-2">25 Déc</p>
                  <p className="font-semibold text-gray-800">Noël</p>
                  <p className="text-sm text-gray-600 mt-1">Naissance de Jésus</p>
                </div>
              </div>
              <div className="text-center mt-6">
                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                  Voir le calendrier complet
                </button>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
