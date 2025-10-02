import { Church, Users, Calendar, BookOpen, MapPin, Heart } from 'lucide-react';

export default function Home() {
  return (
    <div>
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Church className="w-16 h-16 mx-auto mb-6 text-yellow-300" />
            <h1 className="text-5xl font-bold mb-6">Bienvenue sur Communio</h1>
            <p className="text-xl mb-8 text-blue-100">
              Connectez-vous avec votre paroisse, découvrez les communautés chrétiennes
              et partagez votre foi avec d'autres croyants.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#parishes"
                className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                Trouver une paroisse
              </a>
              <a
                href="#communities"
                className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-400 transition-colors border-2 border-white"
              >
                Rejoindre une communauté
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Notre Mission</h2>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Communio est une plateforme dédiée à la vie paroissiale et communautaire.
              Notre objectif est de faciliter la communication entre les fidèles et leurs paroisses,
              de promouvoir les activités et événements, et d'aider chacun à approfondir sa foi.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Que vous cherchiez une paroisse proche de chez vous, souhaitiez rejoindre une communauté
              ou découvrir les enseignements bibliques, Communio est là pour vous accompagner dans votre
              cheminement spirituel.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Nos Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <MapPin className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Paroisses</h3>
              <p className="text-gray-600">
                Trouvez une paroisse près de chez vous avec les horaires des messes
                et toutes les informations pratiques.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <BookOpen className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Bible</h3>
              <p className="text-gray-600">
                Découvrez le verset du jour, recherchez dans la Bible et suivez
                un plan de lecture adapté à votre rythme.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <Users className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Communautés</h3>
              <p className="text-gray-600">
                Rejoignez des groupes de jeunes, chorales, scouts et autres
                communautés pour vivre votre foi ensemble.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <Calendar className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Événements</h3>
              <p className="text-gray-600">
                Consultez l'agenda liturgique et découvrez tous les événements
                organisés par les paroisses.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <Heart className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Charité</h3>
              <p className="text-gray-600">
                Soutenez les œuvres de charité et les projets de votre paroisse
                par vos dons et votre engagement.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <Church className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Prière</h3>
              <p className="text-gray-600">
                Partagez vos intentions de prière et priez avec la communauté
                pour les besoins de chacun.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Verset du Jour</h2>
          <div className="max-w-2xl mx-auto bg-blue-700 p-8 rounded-lg">
            <p className="text-xl italic mb-4">
              "Car Dieu a tant aimé le monde qu'il a donné son Fils unique,
              afin que quiconque croit en lui ne périsse point, mais qu'il ait la vie éternelle."
            </p>
            <p className="text-blue-200 font-semibold">Jean 3:16</p>
          </div>
          <a
            href="#bible"
            className="inline-block mt-8 bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            Découvrir plus de versets
          </a>
        </div>
      </section>
    </div>
  );
}
