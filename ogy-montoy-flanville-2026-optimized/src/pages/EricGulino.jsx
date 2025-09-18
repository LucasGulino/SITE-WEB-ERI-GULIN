import { Link } from 'react-router-dom'
import { Users, Leaf, Shield, Vote, ArrowRight, Building, Briefcase, Calendar } from 'lucide-react'
import { Button } from '../components/ui/button'

const EricGulino = () => {
  const timeline = [
    {
      year: 1965,
      title: "Naissance",
      description: "à Thionville, ancrage familial dans la vallée de la Fensch",
      type: "personal"
    },
    {
      year: 1980,
      title: "Études",
      description: "en section sportive Sport Études Lutte",
      type: "education"
    },
    {
      year: 1995,
      title: "1er mandat",
      description: "1er adjoint au Maire de Montoy Flanville",
      type: "political"
    },
    {
      year: 2000,
      title: "Activités professionnelles",
      description: "Directeur d'établissement dans l'équipement pour PL",
      type: "professional"
    },
    {
      year: 2002,
      title: "Premier mandat de Maire",
      description: "de la commune de Montoy Flanville",
      type: "political"
    },
    {
      year: 2005,
      title: "Collaborateur de cabinet",
      description: "du Président de la Région Lorraine",
      type: "professional"
    },
    {
      year: 2017,
      title: "Maire",
      description: "de la commune de Ogy-Montoy-Flanville",
      type: "political"
    },
    {
      year: 2022,
      title: "Secrétaire Général",
      description: "de la commune de Farébersviller",
      type: "professional"
    }
  ]

  const experiences = [
    {
      icon: <Building className="h-8 w-8 text-ogy-blue" />,
      title: "Vice-président communauté de communes",
      period: "Depuis 2017",
      description: "En charge du développement économique et de l'aménagement du territoire",
      color: "bg-ogy-blue"
    },
    {
      icon: <Users className="h-8 w-8 text-ogy-green" />,
      title: "Maire d'Ogy-Montoy Flanville",
      period: "Depuis 2017",
      description: "Plus de 30 ans d'expérience et de gestion municipale",
      color: "bg-ogy-green"
    },
    {
      icon: <Briefcase className="h-8 w-8 text-ogy-orange" />,
      title: "Gérant d'entreprise",
      period: "Depuis 2010",
      description: "Fondateur gérant de la société d'événementiel Sonoanim",
      color: "bg-ogy-orange"
    },
    {
      icon: <Calendar className="h-8 w-8 text-ogy-blue" />,
      title: "Secrétaire Général",
      period: "Farébersviller",
      description: "Gestion des services de la commune et des 70 agents",
      color: "bg-ogy-blue"
    }
  ]

  const valeurs = [
    {
      icon: <Users className="h-8 w-8 text-ogy-blue" />,
      title: "Proximité",
      description: "Une écoute attentive des habitants et une présence constante sur le terrain pour répondre aux besoins de chacun.",
      color: "bg-ogy-blue"
    },
    {
      icon: <Leaf className="h-8 w-8 text-ogy-green" />,
      title: "Écologie",
      description: "Un développement durable qui préserve notre environnement naturel et prépare l'avenir de nos enfants.",
      color: "bg-ogy-green"
    },
    {
      icon: <Shield className="h-8 w-8 text-ogy-orange" />,
      title: "Rigueur",
      description: "Une gestion transparente et efficace des finances publiques au service de l'intérêt général.",
      color: "bg-ogy-orange"
    },
    {
      icon: <Vote className="h-8 w-8 text-ogy-blue" />,
      title: "Participation",
      description: "Une démocratie participative où chaque citoyen peut contribuer aux décisions qui façonnent notre commune.",
      color: "bg-ogy-blue"
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-ogy-blue to-ogy-green text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-black">
              Eric Gulino
            </h1>
            <div className="text-xl md:text-2xl mb-8 space-y-2 text-black">
              <p>60 ans • Élu depuis 1995</p>
              <p>Maire depuis 2017 d'Ogy-Montoy-Flanville</p>
              <p>Social démocrate - Humaniste</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-ogy-xl max-w-4xl mx-auto">
              <blockquote className="text-xl md:text-2xl italic leading-relaxed text-black">
                "Je veux offrir à mon village que j'aime une perspective d'avenir et faire tout ce qui est en mon pouvoir pour que Ogy-Montoy-Flanville demeure une commune unie, innovante et solidaire"
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-black mb-12">
            Parcours
          </h2>
          
          {/* Timeline Desktop */}
          <div className="hidden lg:block relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-ogy-blue"></div>
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                    <div className="bg-white p-6 rounded-ogy-lg shadow-lg hover:shadow-xl transition-all duration-300">
                      <div className="text-2xl font-bold text-ogy-blue mb-2">{item.year}</div>
                      <h3 className="text-xl font-bold text-black mb-2">{item.title}</h3>
                      <p className="text-black">{item.description}</p>
                    </div>
                  </div>
                  
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-ogy-blue rounded-full border-4 border-white shadow-lg"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline Mobile */}
          <div className="lg:hidden">
            <div className="relative pl-8">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-ogy-blue"></div>
              
              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <div key={index} className="relative">
                    <div className="absolute -left-6 w-3 h-3 bg-ogy-blue rounded-full border-2 border-white"></div>
                    <div className="bg-white p-4 rounded-ogy shadow-lg">
                      <div className="text-lg font-bold text-ogy-blue mb-1">{item.year}</div>
                      <h3 className="text-lg font-bold text-black mb-1">{item.title}</h3>
                      <p className="text-black text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expériences professionnelles */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-black mb-12">
            Expériences professionnelles
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {experiences.map((experience, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-ogy-xl shadow-lg hover:shadow-xl transition-all duration-300 group border-l-4 border-ogy-blue"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {experience.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-black mb-2">{experience.title}</h3>
                    <p className="text-ogy-blue font-semibold mb-3">{experience.period}</p>
                    <p className="text-black leading-relaxed">{experience.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mes valeurs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Mes valeurs
            </h2>
            <p className="text-xl text-black max-w-3xl mx-auto">
              Les principes qui guident mon action politique
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {valeurs.map((valeur, index) => (
              <div 
                key={index}
                className="bg-white p-6 rounded-ogy-xl shadow-lg hover:shadow-xl transition-all duration-300 group text-center"
              >
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  {valeur.icon}
                </div>
                <h3 className="text-xl font-bold text-black mb-4">{valeur.title}</h3>
                <p className="text-black leading-relaxed">{valeur.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-ogy-blue to-ogy-green text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-6 text-black">
            Élu de proximité et de terrain
          </h3>
          <p className="text-xl mb-8 text-black max-w-3xl mx-auto">
            Plus de 25 ans d'engagement au service des habitants. 
            Découvrez notre programme et rejoignez notre équipe pour construire ensemble l'avenir d'Ogy-Montoy-Flanville.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/programme">
              <Button className="bg-ogy-orange hover:bg-ogy-orange-dark text-white px-8 py-3 text-lg rounded-ogy">
                Découvrir le programme
              </Button>
            </Link>
            <Link to="/participer">
              <Button className="bg-white text-ogy-blue hover:bg-gray-100 px-8 py-3 text-lg rounded-ogy">
                Rejoindre l'équipe
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default EricGulino

