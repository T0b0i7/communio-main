import { Church, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Church className="w-6 h-6" />
              <span className="text-xl font-bold">Communio</span>
            </div>
            <p className="text-blue-200 text-sm">
              Application chrétienne pour connecter les paroisses et leurs communautés.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="text-blue-200 hover:text-white transition-colors">Accueil</a></li>
              <li><a href="#parishes" className="text-blue-200 hover:text-white transition-colors">Paroisses</a></li>
              <li><a href="#bible" className="text-blue-200 hover:text-white transition-colors">Bible</a></li>
              <li><a href="#communities" className="text-blue-200 hover:text-white transition-colors">Communautés</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Ressources</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#events" className="text-blue-200 hover:text-white transition-colors">Agenda</a></li>
              <li><a href="#contact" className="text-blue-200 hover:text-white transition-colors">Contact</a></li>
              <li><a href="#dashboard" className="text-blue-200 hover:text-white transition-colors">Espace Admin</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span className="text-blue-200">contact@communio.fr</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span className="text-blue-200">+33 1 23 45 67 89</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span className="text-blue-200">Paris, France</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-800 mt-8 pt-8 text-center text-sm text-blue-200">
          <p>&copy; 2025 Communio. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
