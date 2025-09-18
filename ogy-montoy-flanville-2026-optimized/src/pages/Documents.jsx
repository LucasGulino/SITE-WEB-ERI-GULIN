import React from 'react'
import { FileText, Download, Eye, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Documents = () => {
  const documents = [
    {
      titre: "Le droit de savoir",
      description: "Document de transparence sur la gestion municipale et les projets en cours",
      type: "PDF",
      taille: "2.1 MB",
      date: "Janvier 2026",
      url: "#",
      icon: FileText,
      couleur: "bg-ogy-blue"
    },
    {
      titre: "Candidature officielle",
      description: "Présentation officielle de notre candidature et de notre équipe",
      type: "PDF",
      taille: "1.8 MB",
      date: "Décembre 2025",
      url: "#",
      icon: FileText,
      couleur: "bg-ogy-green"
    },
    {
      titre: "Programme détaillé 2026-2032",
      description: "Version complète de nos 50 engagements avec détails et calendrier",
      type: "PDF",
      taille: "3.2 MB",
      date: "Janvier 2026",
      url: "#",
      icon: FileText,
      couleur: "bg-ogy-orange"
    },
    {
      titre: "Bilan du mandat 2020-2026",
      description: "Rapport complet des réalisations et actions menées",
      type: "PDF",
      taille: "2.8 MB",
      date: "Décembre 2025",
      url: "#",
      icon: FileText,
      couleur: "bg-ogy-blue"
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-ogy-blue to-ogy-green text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-black">
            Documents de campagne
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-black max-w-4xl mx-auto">
            Retrouvez tous les documents officiels de notre campagne municipale
          </p>
        </div>
      </section>

      {/* Section Introduction */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-black mb-6">
              Transparence et information
            </h2>
            <p className="text-xl text-black max-w-4xl mx-auto leading-relaxed">
              Dans un souci de transparence et d'information complète, nous mettons à votre disposition l'ensemble des documents relatifs à notre candidature et à notre programme municipal.
            </p>
          </div>
        </div>
      </section>

      {/* Section Documents */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {documents.map((doc, index) => {
              const IconComponent = doc.icon
              return (
                <div key={index} className="bg-white rounded-ogy-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className={`${doc.couleur} p-6 text-white`}>
                    <div className="flex items-center justify-between mb-4">
                      <IconComponent className="h-12 w-12" />
                      <div className="text-right">
                        <div className="text-sm opacity-90">{doc.type}</div>
                        <div className="text-sm opacity-90">{doc.taille}</div>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{doc.titre}</h3>
                    <div className="flex items-center text-sm opacity-90">
                      <Calendar className="h-4 w-4 mr-2" />
                      {doc.date}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <p className="text-black mb-6 leading-relaxed">
                      {doc.description}
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button 
                        className="bg-ogy-blue hover:bg-ogy-blue-dark text-white px-6 py-3 rounded-ogy flex items-center justify-center space-x-2"
                        onClick={() => window.open(doc.url, '_blank')}
                      >
                        <Eye className="h-5 w-5" />
                        <span>Consulter</span>
                      </Button>
                      <Button 
                        variant="outline"
                        className="border-ogy-blue text-ogy-blue hover:bg-ogy-blue hover:text-white px-6 py-3 rounded-ogy flex items-center justify-center space-x-2"
                        onClick={() => window.open(doc.url, '_blank')}
                      >
                        <Download className="h-5 w-5" />
                        <span>Télécharger</span>
                      </Button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section Informations légales */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-50 p-8 rounded-ogy-xl">
            <h3 className="text-2xl font-bold text-black mb-6">
              Informations sur les documents
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold text-black mb-3">Format et accessibilité</h4>
                <ul className="space-y-2 text-black">
                  <li>• Tous les documents sont au format PDF</li>
                  <li>• Accessibles sur tous les appareils</li>
                  <li>• Optimisés pour l'impression</li>
                  <li>• Versions haute résolution disponibles</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-black mb-3">Mise à jour</h4>
                <ul className="space-y-2 text-black">
                  <li>• Documents régulièrement actualisés</li>
                  <li>• Nouvelles versions signalées</li>
                  <li>• Historique des versions conservé</li>
                  <li>• Notifications par email disponibles</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section CTA */}
      <section className="py-20 bg-gradient-to-r from-ogy-green to-ogy-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-black">
            Une question sur nos documents ?
          </h2>
          <p className="text-xl mb-12 text-black max-w-4xl mx-auto">
            N'hésitez pas à nous contacter pour toute demande d'information complémentaire ou pour obtenir des versions spécifiques de nos documents.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button className="bg-ogy-orange hover:bg-ogy-orange-dark text-white px-12 py-4 text-lg rounded-ogy font-semibold">
              Nous contacter
            </Button>
            <Button className="bg-white text-ogy-blue hover:bg-gray-100 px-12 py-4 text-lg rounded-ogy font-semibold">
              Newsletter
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Documents

