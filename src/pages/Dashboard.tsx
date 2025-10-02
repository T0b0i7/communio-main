import { Users, Church, Calendar, Heart, TrendingUp, Activity } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../components/Card';
import { mockStats } from '../data/mockData';

export default function Dashboard() {
  const stats = [
    { title: 'Paroisses actives', value: mockStats.totalParishes, icon: Church, color: 'bg-blue-500' },
    { title: 'Utilisateurs inscrits', value: mockStats.totalUsers, icon: Users, color: 'bg-green-500' },
    { title: 'Communautés', value: mockStats.totalCommunities, icon: Activity, color: 'bg-purple-500' },
    { title: 'Événements', value: mockStats.totalEvents, icon: Calendar, color: 'bg-orange-500' },
    { title: 'Dons reçus', value: `${mockStats.totalDonations}€`, icon: Heart, color: 'bg-red-500' }
  ];

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Tableau de bord</h1>
          <p className="text-gray-600">Vue d'ensemble de l'activité Communio</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <CardBody className="flex items-center space-x-4">
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                  </div>
                </CardBody>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">Évolution des dons</h2>
                <TrendingUp className="w-5 h-5 text-green-500" />
              </div>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                {mockStats.monthlyStats.map((month) => (
                  <div key={month.month}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">{month.month}</span>
                      <span className="text-sm font-semibold text-gray-800">{month.donations}€</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all"
                        style={{ width: `${(month.donations / 800) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">Nouveaux utilisateurs</h2>
                <Users className="w-5 h-5 text-blue-500" />
              </div>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                {mockStats.monthlyStats.map((month) => (
                  <div key={month.month}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">{month.month}</span>
                      <span className="text-sm font-semibold text-gray-800">{month.users}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-600 h-2 rounded-full transition-all"
                        style={{ width: `${(month.users / 250) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <Card>
            <CardHeader>
              <h2 className="text-xl font-bold text-gray-800">Communautés par catégorie</h2>
            </CardHeader>
            <CardBody>
              <div className="space-y-3">
                {mockStats.communityCategories.map((category) => (
                  <div key={category.name} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <span className="font-medium text-gray-700">{category.name}</span>
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {category.count}
                    </span>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader>
              <h2 className="text-xl font-bold text-gray-800">Activité récente</h2>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                <div className="flex items-start space-x-3 pb-3 border-b border-gray-200">
                  <div className="bg-green-100 p-2 rounded-full">
                    <Users className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">Nouveau membre inscrit</p>
                    <p className="text-xs text-gray-600">Jeunes Chrétiens Lyon - Il y a 2h</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 pb-3 border-b border-gray-200">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <Calendar className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">Nouvel événement créé</p>
                    <p className="text-xs text-gray-600">Retraite spirituelle - Il y a 5h</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 pb-3 border-b border-gray-200">
                  <div className="bg-red-100 p-2 rounded-full">
                    <Heart className="w-4 h-4 text-red-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">Don reçu</p>
                    <p className="text-xs text-gray-600">75€ - Cathédrale Saint-Jean - Il y a 1j</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-purple-100 p-2 rounded-full">
                    <Church className="w-4 h-4 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">Nouvelle paroisse ajoutée</p>
                    <p className="text-xs text-gray-600">Basilique Notre-Dame - Il y a 2j</p>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card>
            <CardHeader className="bg-blue-600 text-white">
              <h3 className="font-semibold">Gestion des Paroisses</h3>
            </CardHeader>
            <CardBody>
              <p className="text-gray-600 text-sm mb-4">
                Ajouter, modifier ou supprimer des paroisses
              </p>
              <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Gérer les paroisses
              </button>
            </CardBody>
          </Card>

          <Card>
            <CardHeader className="bg-green-600 text-white">
              <h3 className="font-semibold">Gestion des Événements</h3>
            </CardHeader>
            <CardBody>
              <p className="text-gray-600 text-sm mb-4">
                Créer et gérer les événements à venir
              </p>
              <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors font-medium">
                Gérer les événements
              </button>
            </CardBody>
          </Card>

          <Card>
            <CardHeader className="bg-purple-600 text-white">
              <h3 className="font-semibold">Gestion des Communautés</h3>
            </CardHeader>
            <CardBody>
              <p className="text-gray-600 text-sm mb-4">
                Administrer les groupes et communautés
              </p>
              <button className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors font-medium">
                Gérer les communautés
              </button>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
