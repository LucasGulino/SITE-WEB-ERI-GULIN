import React, { useState } from 'react';
import { MapPin, ChevronDown, ChevronUp, Target, ExternalLink, Eye } from 'lucide-react';
import { getEngagements } from '../data/engagements';

const Quartiers = () => {
  const [selectedQuartier, setSelectedQuartier] = useState(null);
  const [expandedEngagement, setExpandedEngagement] = useState(null);

  const quartiers = [
    {
      nom: "Le Cugnot",
      couleur: "bg-blue-600",
      couleurClair: "bg-blue-50",
      couleurTexte: "text-blue-600",
      couleurBorder: "border-blue-200",
      engagements: [11, 12, 29, 30, 31, 32, 33, 35, 39, 43, 44, 45, 46, 47, 49],
      themes: "Sécurité (vidéoprotection, sécurisation des carrefours), mobilités douces (voie verte, vélobus, connexions au Mettis), entretien des voiries et espaces verts, aménagements ludiques (city‑stade/pump‑track) et végétalisation.",
      resume: "Quartier axé sur la sécurité et les mobilités douces avec des aménagements ludiques."
    },
    {
      nom: "Montoy",
      couleur: "bg-green-600",
      couleurClair: "bg-green-50",
      couleurTexte: "text-green-600",
      couleurBorder: "border-green-200",
      engagements: [11, 12, 19, 28, 29, 30, 31, 32, 33, 35, 37, 38, 39, 40, 42, 44, 46, 47, 48, 49],
      themes: "Vidéoprotection et sensibilisation, santé (maison de santé), soutien aux commerces et au maraîchage, entretien des infrastructures, sécurité routière, transformation d'une ferme en pôles logements/bureaux, création d'une salle culturelle, aménagements sportifs, révision du PLU, mobilité et végétalisation.",
      resume: "Développement économique et sanitaire avec maison de santé et soutien aux commerces locaux."
    },
    {
      nom: "La Chappe",
      couleur: "bg-purple-600",
      couleurClair: "bg-purple-50",
      couleurTexte: "text-purple-600",
      couleurBorder: "border-purple-200",
      engagements: [11, 29, 30, 31, 32, 33, 35, 36, 39, 40, 44, 46, 48, 49, 50],
      themes: "Fibre dédiée à la vidéoprotection, entretien des voiries/espaces verts/mobilier, sécurisation des carrefours, extension de l'école, aménagement d'aire de jeux, PLU raisonné, transport vers le Mettis, plantation d'arbres, rénovation thermique et éclairage LED.",
      resume: "Focus sur l'éducation avec extension d'école et amélioration des infrastructures familiales."
    },
    {
      nom: "L'Etang",
      couleur: "bg-cyan-600",
      couleurClair: "bg-cyan-50",
      couleurTexte: "text-cyan-600",
      couleurBorder: "border-cyan-200",
      engagements: [12, 29, 30, 31, 32, 33, 35, 44, 46, 48, 49],
      themes: "Sensibilisation à la propreté et à la sécurité routière, entretien des voiries, espaces verts et mobilier urbain, création de parkings, sécurisation des carrefours, transport collectif, plantation d'arbres et rénovation thermique/végétalisation.",
      resume: "Amélioration du cadre de vie avec focus sur la propreté et la sécurité routière."
    },
    {
      nom: "Le Mai Joly",
      couleur: "bg-indigo-600",
      couleurClair: "bg-indigo-50",
      couleurTexte: "text-indigo-600",
      couleurBorder: "border-indigo-200",
      engagements: [29, 30, 31, 32, 33, 35, 44, 46, 47, 48, 49],
      themes: "Entretien des voiries et espaces verts, réfection de chaussées, création de parkings, sécurisation des carrefours, soutien aux mobilités (Mettis), plantation et reboisement, rénovation thermique et végétalisation des cours.",
      resume: "Rénovation urbaine et développement durable avec reboisement et rénovation thermique."
    },
    {
      nom: "Le Patural",
      couleur: "bg-emerald-600",
      couleurClair: "bg-emerald-50",
      couleurTexte: "text-emerald-600",
      couleurBorder: "border-emerald-200",
      engagements: [12, 28, 29, 30, 31, 32, 33, 35, 39, 42, 44, 46, 47, 48],
      themes: "Sensibilisation, extension du maraîchage/magasin Mets fermiers, entretien des voiries et du rucher‑école, aménagements ludiques (aire de jeux), poursuite de l'œuvre pédagogique du musée Jean‑Marie Pelt, mobilité vers le Mettis, plantations et reboisements, rénovation thermique.",
      resume: "Quartier nature avec extension du maraîchage et valorisation du patrimoine Jean-Marie Pelt."
    },
    {
      nom: "Flanville",
      couleur: "bg-orange-600",
      couleurClair: "bg-orange-50",
      couleurTexte: "text-orange-600",
      couleurBorder: "border-orange-200",
      engagements: [12, 29, 30, 31, 32, 33, 35, 39, 40, 44, 45, 46, 47, 49, 50],
      themes: "Sensibilisation à la propreté et sécurité routière, entretien des voiries, espaces verts (12 espaces verts, 3,7 km de sentiers), projet pour le château d'eau et placette de la Fontaine, création de parkings, sécurisation et city‑stade, révision du PLU, mise en service d'un vélobus, transport vers le Mettis, plantations, reboisements, éclairage LED.",
      resume: "Valorisation du patrimoine avec projet château d'eau et développement des espaces verts."
    },
    {
      nom: "Saint Agnan",
      couleur: "bg-red-600",
      couleurClair: "bg-red-50",
      couleurTexte: "text-red-600",
      couleurBorder: "border-red-200",
      engagements: [11, 12, 27, 29, 30, 31, 32, 33, 34, 35, 43, 44, 46, 47, 50],
      themes: "Vidéoprotection, sensibilisation à la propreté et à la vitesse, rénovation de l'orgue en 2029, entretien des voiries et espaces verts, réfection de chaussées, création de parkings, aménagement des allées du cimetière, sécurisation des carrefours, voie verte avec la communauté de communes, transport vers le Mettis, plantation d'arbres, reboisement (haies du ruisseau Dame Jeanette) et éclairage LED.",
      resume: "Préservation du patrimoine culturel avec rénovation de l'orgue et aménagement du cimetière."
    },
    {
      nom: "Puche",
      couleur: "bg-teal-600",
      couleurClair: "bg-teal-50",
      couleurTexte: "text-teal-600",
      couleurBorder: "border-teal-200",
      engagements: [12, 29, 30, 31, 32, 33, 34, 35, 43, 44, 46, 47, 50],
      themes: "Sensibilisation et réduction des vitesses, entretien des voiries et espaces verts, réfection de chaussées, création de parkings, sécurisation des carrefours, voie verte et mobilité douce avec la CCHCPP, transport vers le Mettis, plantations et haies le long du ruisseau, éclairage LED.",
      resume: "Mobilité douce et préservation environnementale avec voie verte et haies le long du ruisseau."
    },
    {
      nom: "Ogy",
      couleur: "bg-amber-600",
      couleurClair: "bg-amber-50",
      couleurTexte: "text-amber-600",
      couleurBorder: "border-amber-200",
      engagements: [5, 11, 12, 24, 29, 30, 31, 32, 33, 35, 39, 40, 44, 46, 47, 48, 49, 50],
      themes: "Maintien des services publics (pas de fermeture de mairie), vidéoprotection, sensibilisation à la propreté et sécurité routière, maison seniors avec lien intergénérationnel, entretien des voiries et bâtiments (mairie, salle des fêtes, MAM), gestion des espaces verts (16 espaces verts, 1,4 km de sentiers), réfection de chaussées, création de parkings, sécurisation et jardin pour animaux, révision du PLU, transport vers le Mettis, plantations/reboisements, rénovation énergétique des bâtiments, végétalisation et éclairage LED.",
      resume: "Centre administratif avec maintien des services publics et création d'une maison seniors."
    }
  ];

  const toggleQuartier = (index) => {
    setSelectedQuartier(selectedQuartier === index ? null : index);
    setExpandedEngagement(null); // Reset expanded engagement when changing quartier
  };

  const toggleEngagement = (numero) => {
    setExpandedEngagement(expandedEngagement === numero ? null : numero);
  };

  const EngagementCard = ({ engagement, quartier }) => {
    const isExpanded = expandedEngagement === engagement.numero;
    
    return (
      <div className={`${quartier.couleurClair} ${quartier.couleurBorder} border-2 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-md`}>
        <div className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-start space-x-3 flex-1">
              <div className={`${quartier.couleur} text-white w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm flex-shrink-0 mt-0.5`}>
                {engagement.numero}
              </div>
              <div className="flex-1">
                <h5 className={`font-semibold ${quartier.couleurTexte} text-sm md:text-base mb-2`}>
                  {engagement.titre}
                </h5>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {engagement.description.length > 120 
                    ? `${engagement.description.substring(0, 120)}...` 
                    : engagement.description}
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-end">
            <button
              onClick={() => toggleEngagement(engagement.numero)}
              className={`inline-flex items-center space-x-1 ${quartier.couleurTexte} hover:opacity-70 text-sm font-medium transition-opacity duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 px-2 py-1 rounded`}
              aria-expanded={isExpanded}
              aria-controls={`engagement-${engagement.numero}`}
            >
              <Eye className="h-3 w-3" />
              <span>{isExpanded ? 'Masquer' : 'Aperçu'}</span>
              {isExpanded ? (
                <ChevronUp className="h-3 w-3" />
              ) : (
                <ChevronDown className="h-3 w-3" />
              )}
            </button>
          </div>
        </div>
        
        {isExpanded && (
          <div 
            id={`engagement-${engagement.numero}`}
            className="px-4 pb-4 border-t border-gray-200 bg-white"
          >
            <div className="pt-4">
              <p className="text-gray-700 mb-4 leading-relaxed text-sm">
                {engagement.description}
              </p>
              
              {engagement.objectifs && engagement.objectifs.length > 0 && (
                <div>
                  <h6 className="font-semibold text-gray-900 mb-2 text-sm">Objectifs :</h6>
                  <ul className="space-y-1">
                    {engagement.objectifs.map((objectif, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-xs text-gray-600">
                        <div className={`w-1.5 h-1.5 ${quartier.couleur} rounded-full mt-1.5 flex-shrink-0`}></div>
                        <span>{objectif}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-ogy-blue text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Nos Quartiers
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Découvrez les engagements spécifiques à chaque quartier de notre commune.
              Cliquez sur votre quartier pour voir les projets qui vous concernent.
            </p>
          </div>
        </div>
      </section>

      {/* Section Quartiers - Mode Accordéon Vertical */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {quartiers.map((quartier, index) => {
              const engagementsData = getEngagements(quartier.engagements);
              const isSelected = selectedQuartier === index;
              
              return (
                <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 transition-all duration-300">
                  <button
                    onClick={() => toggleQuartier(index)}
                    className={`w-full ${quartier.couleur} p-6 text-white hover:opacity-90 transition-opacity duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
                    aria-expanded={isSelected}
                    aria-controls={`quartier-${index}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <MapPin className="h-6 w-6" />
                        <div className="text-left">
                          <h3 className="text-xl font-bold">{quartier.nom}</h3>
                          <p className="text-sm opacity-90 mt-1">{quartier.resume}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="text-sm bg-white/20 px-3 py-1 rounded-full font-medium">
                          {quartier.engagements.length} engagements
                        </span>
                        {isSelected ? (
                          <ChevronUp className="h-5 w-5" />
                        ) : (
                          <ChevronDown className="h-5 w-5" />
                        )}
                      </div>
                    </div>
                  </button>
                  
                  {isSelected && (
                    <div 
                      id={`quartier-${index}`}
                      className="p-6 border-t border-gray-200 animate-in slide-in-from-top-2 duration-300"
                    >
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold text-black mb-3 flex items-center">
                          <Target className="h-5 w-5 mr-2 text-ogy-blue" />
                          Thèmes récurrents
                        </h4>
                        <p className="text-gray-700 leading-relaxed text-sm">
                          {quartier.themes}
                        </p>
                      </div>
                      
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold text-black mb-4">
                          Engagements concernés
                        </h4>
                        <div className="grid gap-4 md:grid-cols-1">
                          {engagementsData.map((engagement) => (
                            <EngagementCard 
                              key={engagement.numero} 
                              engagement={engagement} 
                              quartier={quartier}
                            />
                          ))}
                        </div>
                      </div>
                      
                      <div className="pt-4 border-t border-gray-200 text-center">
                        <a 
                          href="/programme" 
                          className="inline-flex items-center space-x-2 bg-ogy-blue text-white px-6 py-3 rounded-xl font-semibold hover:bg-ogy-blue-dark transition-colors duration-200"
                        >
                          <span>Consulter le programme complet</span>
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section CTA */}
      <section className="bg-ogy-blue text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Votre quartier, nos priorités
          </h2>
          <p className="text-xl mb-8">
            Chaque secteur de notre commune bénéficie d'une attention particulière 
            avec des projets adaptés aux besoins spécifiques de ses habitants.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/programme" 
              className="bg-white text-ogy-blue px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-300"
            >
              Découvrir notre programme complet
            </a>
            <a 
              href="/contact" 
              className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-ogy-blue transition-colors duration-300"
            >
              Nous contacter
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Quartiers;

