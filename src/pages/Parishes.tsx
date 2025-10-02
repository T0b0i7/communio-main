import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../components/Card';
import { mockParishes } from '../data/mockData';

export default function Parishes() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Nos Paroisses</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Trouvez une paroisse proche de chez vous et découvrez les horaires des messes
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {mockParishes.map((parish) => (
            <Card key={parish.id}>
              <CardHeader>
                <h2 className="text-2xl font-bold text-gray-800">{parish.name}</h2>
                <p className="text-gray-600">{parish.city}</p>
              </CardHeader>
              <CardBody>
                <p className="text-gray-700 mb-4">{parish.description}</p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-gray-800">{parish.address}</p>
                      <p className="text-gray-600">{parish.postal_code} {parish.city}</p>
                    </div>
                  </div>

                  {parish.phone && (
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-blue-600 flex-shrink-0" />
                      <a href={`tel:${parish.phone}`} className="text-blue-600 hover:underline">
                        {parish.phone}
                      </a>
                    </div>
                  )}

                  {parish.email && (
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-blue-600 flex-shrink-0" />
                      <a href={`mailto:${parish.email}`} className="text-blue-600 hover:underline">
                        {parish.email}
                      </a>
                    </div>
                  )}
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <Clock className="w-5 h-5 text-blue-600" />
                    <h3 className="font-semibold text-gray-800">Horaires des messes</h3>
                  </div>
                  <div className="space-y-2">
                    {Object.entries(parish.mass_schedule).map(([day, times]) => (
                      <div key={day} className="flex justify-between">
                        <span className="font-medium text-gray-700">{day}</span>
                        <span className="text-gray-600">{times.join(', ')}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${parish.latitude},${parish.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
                  >
                    <MapPin className="w-4 h-4 mr-2" />
                    Voir sur la carte
                  </a>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Carte des paroisses</h2>
          <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
            <div className="text-center text-gray-600">
              <MapPin className="w-12 h-12 mx-auto mb-2" />
              <p>Carte interactive Google Maps / OpenStreetMap</p>
              <p className="text-sm mt-2">Intégration disponible avec API</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
