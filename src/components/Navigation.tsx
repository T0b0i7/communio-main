import { useState } from 'react';
import { Menu, X, Church } from 'lucide-react';

interface NavigationProps {
  isAdmin?: boolean;
  onNavigate?: (page: string) => void;
}

export default function Navigation({ isAdmin = false, onNavigate }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const publicLinks = [
    { name: 'Accueil', page: 'home' },
    { name: 'Paroisses', page: 'parishes' },
    { name: 'Bible', page: 'bible' },
    { name: 'Communautés', page: 'communities' },
    { name: 'Agenda', page: 'events' },
    { name: 'Contact', page: 'contact' }
  ];

  const adminLinks = [
    { name: 'Tableau de bord', page: 'dashboard' },
    { name: 'Paroisses', page: 'admin-parishes' },
    { name: 'Événements', page: 'admin-events' },
    { name: 'Communautés', page: 'admin-communities' },
    { name: 'Statistiques', page: 'admin-stats' }
  ];

  const links = isAdmin ? adminLinks : publicLinks;

  const handleClick = (page: string) => {
    if (onNavigate) {
      onNavigate(page);
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <button
            onClick={() => handleClick(isAdmin ? 'dashboard' : 'home')}
            className="flex items-center space-x-2 cursor-pointer"
          >
            <Church className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-bold text-blue-900">Communio</span>
          </button>

          <div className="hidden md:flex space-x-8">
            {links.map((link) => (
              <button
                key={link.name}
                onClick={() => handleClick(link.page)}
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                {link.name}
              </button>
            ))}
          </div>

          {!isAdmin && (
            <button
              onClick={() => handleClick('dashboard')}
              className="hidden md:block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Espace Admin
            </button>
          )}

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {links.map((link) => (
              <button
                key={link.name}
                onClick={() => handleClick(link.page)}
                className="block w-full text-left py-2 text-gray-700 hover:text-blue-600 transition-colors"
              >
                {link.name}
              </button>
            ))}
            {!isAdmin && (
              <button
                onClick={() => handleClick('dashboard')}
                className="block w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-center"
              >
                Espace Admin
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
