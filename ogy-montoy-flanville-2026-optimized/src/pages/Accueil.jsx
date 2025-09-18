import { Link } from 'react-router-dom'
import { Users, Heart, Building, ArrowRight, CheckCircle, ChevronDown } from 'lucide-react'
import { Button } from '../components/ui/button'
import photoGroupe from '../assets/photo-groupe.jpg'

const Accueil = () => {
  const priorites = [
    {
      icon: <Users className="h-8 w-8 text-white" />,
      title: "Proximité des élus et des services avec les habitants",
      subtitle: "De l'écoute, de la transparence et de la concertation",
      color: "bg-ogy-blue"
    },
    {
      icon: <Heart className="h-8 w-8 text-white" />,
      title: "Politique de la famille, économie, vie associative et culturelle",
      subtitle: "Avancer ensemble main dans la main",
      color: "bg-ogy-green"
    },
    {
      icon: <Building className="h-8 w-8 text-white" />,
      title: "Urbanisation et Aménagement",
      subtitle: "La qualité de vie à préserver",
      color: "bg-ogy-orange"
    }
  ]

  const realisations = [
    "Adaptation des services municipaux aux besoins des familles",
    "Investissements structurants pour améliorer le cadre de vie",
    "Aménagement de la commune en préservant le cadre rural",
    "Développement des équipements publics et des infrastructures"
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section - Fond bleu uni */}
      <section className="relative min-h-screen bg-ogy-blue text-white overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12">
          {/* Section titre principale */}
          <div className="text-center mb-12">
          </div>

          {/* Titre principal */}
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Une équipe, un projet d'avenir
            </h1>
            <p className="text-xl md:text-2xl mb-6 max-w-5xl mx-auto leading-relaxed">
              Nous avons su collectivement adapter les services municipaux aux besoins des familles,<br />
              réaliser des investissements structurants pour améliorer le cadre de vie,<br />
              aménager la commune tout en préservant le cadre rural.
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              Continuons ensemble
            </h2>
          </div>

          {/* Boutons d'action */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link to="/candidats">
              <Button className="bg-ogy-green hover:bg-ogy-green-dark text-white px-8 py-4 text-lg rounded-ogy font-semibold min-w-[250px] transition-all duration-300 hover:scale-105">
                Découvrir les candidats
              </Button>
            </Link>
            <Link to="/programme">
              <Button className="bg-ogy-orange hover:bg-ogy-orange-dark text-white px-8 py-4 text-lg rounded-ogy font-semibold min-w-[250px] transition-all duration-300 hover:scale-105">
                Découvrir le programme
              </Button>
            </Link>
            <Link to="/participer">
              <Button className="bg-ogy-green hover:bg-ogy-green-dark text-white px-8 py-4 text-lg rounded-ogy font-semibold min-w-[250px] transition-all duration-300 hover:scale-105">
                Participez à la campagne
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Section Nos priorités - Nouveau design */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
              Nos priorités pour le mandat
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trois axes majeurs pour construire ensemble l'avenir de notre commune
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Axe 1 - Proximité */}
            <Link 
              to="/programme?tab=proximite"
              className="group cursor-pointer block h-full"
            >
              <div className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 h-full flex flex-col">
                <div className="p-6 md:p-8 text-center flex-1 flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Users className="h-6 w-6 md:h-8 md:w-8 text-blue-600" />
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4 leading-tight min-h-[3rem] md:min-h-[3.5rem] flex items-center justify-center">
                      Proximité des élus et des services avec les habitants
                    </h3>
                  </div>
                  <p className="text-sm md:text-base text-gray-600 font-medium">
                    De l'écoute, de la transparence et de la concertation
                  </p>
                </div>
              </div>
            </Link>

            {/* Axe 2 - Politique familiale */}
            <Link 
              to="/programme?tab=politique"
              className="group cursor-pointer block h-full"
            >
              <div className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 h-full flex flex-col">
                <div className="p-6 md:p-8 text-center flex-1 flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Heart className="h-6 w-6 md:h-8 md:w-8 text-green-600" />
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4 leading-tight min-h-[3rem] md:min-h-[3.5rem] flex items-center justify-center">
                      Politique de la famille, économie, vie associative et culturelle
                    </h3>
                  </div>
                  <p className="text-sm md:text-base text-gray-600 font-medium">
                    Avancer ensemble main dans la main
                  </p>
                </div>
              </div>
            </Link>

            {/* Axe 3 - Urbanisation */}
            <Link 
              to="/programme?tab=urbanisation"
              className="group cursor-pointer block h-full"
            >
              <div className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 h-full flex flex-col">
                <div className="p-6 md:p-8 text-center flex-1 flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Building className="h-6 w-6 md:h-8 md:w-8 text-orange-600" />
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4 leading-tight min-h-[3rem] md:min-h-[3.5rem] flex items-center justify-center">
                      Urbanisation et Aménagement
                    </h3>
                  </div>
                  <p className="text-sm md:text-base text-gray-600 font-medium">
                    La qualité de vie à préserver
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Section Participation citoyenne */}
      <section className="py-20 bg-gradient-to-r from-ogy-green to-ogy-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-black">
            Votre avis et votre voix comptent
          </h2>
          <p className="text-xl mb-12 text-black max-w-4xl mx-auto">
            Participez à la construction du programme municipal 2026.<br />
            Vos idées et vos propositions sont au cœur de notre démarche participative.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/participer">
              <Button className="bg-ogy-orange hover:bg-ogy-orange-dark text-white px-12 py-4 text-lg rounded-ogy font-semibold">
                Participer à la campagne
              </Button>
            </Link>
            <Link to="/contact">
              <Button className="bg-ogy-blue hover:bg-ogy-blue-dark text-white px-12 py-4 text-lg rounded-ogy font-semibold">
                Nous contacter
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Accueil

