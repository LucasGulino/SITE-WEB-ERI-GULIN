import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown, ChevronUp, Users, Heart, Building } from 'lucide-react';

const Programme = () => {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('proximite');
  const [expandedEngagement, setExpandedEngagement] = useState(null);

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam && ['proximite', 'politique', 'urbanisation'].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  const toggleEngagement = (id) => {
    setExpandedEngagement(expandedEngagement === id ? null : id);
  };

  const engagements = {
    proximite: [
      {
        id: 1,
        title: "Permanence hebdomadaire du Maire et des élus à la rencontre des habitants dans les mairies",
        description: "Pour renforcer le lien avec les habitants, le Maire et les élus tiendront une permanence hebdomadaire dans les mairies, pour échanger directement avec vous.",
        objectifs: [
          "Être proches des citoyens et disponibles pour répondre à leurs questions",
          "Recueillir vos suggestions, préoccupations et idées",
          "Faciliter le dialogue et la transparence avec la population",
          "Renforcer la participation et l'engagement local"
        ],
        message: "Un moment d'échange régulier, pour construire ensemble notre commune."
      },
      {
        id: 2,
        title: "Organisation de réunion publique une fois par an",
        description: "La commune organise chaque année une réunion publique ouverte à tous pour faire le point sur les projets, les actions et les enjeux locaux.",
        objectifs: [
          "Informer les citoyens des avancées et décisions municipales",
          "Recueillir vos avis, questions et suggestions",
          "Favoriser un échange direct et transparent entre élus et habitants",
          "Renforcer la participation citoyenne et le vivre-ensemble"
        ],
        message: "Un rendez-vous privilégié pour construire ensemble l'avenir de notre commune"
      },
      {
        id: 3,
        title: "Mise à disposition des habitants d'une boîte à idées dans les mairies",
        description: "La commune met à la disposition des habitants une boîte à idées dans chaque mairie, pour recueillir vos suggestions, remarques et propositions.",
        objectifs: [
          "Favoriser la participation citoyenne et l'écoute de tous",
          "Encourager l'innovation et l'amélioration des services communaux",
          "Créer un lien direct entre les habitants et la municipalité",
          "Valoriser chaque contribution pour faire évoluer notre commune"
        ],
        message: "Votre avis compte, contribuez à construire ensemble l'avenir de notre territoire !"
      },
      {
        id: 4,
        title: "Haut niveau de service public, optimisation de l'action des agents au plus près des besoins des citoyens",
        description: "La commune s'engage à garantir un service public de qualité, en optimisant l'action de ses agents pour répondre efficacement aux attentes des habitants.",
        objectifs: [
          "Offrir un accueil chaleureux, réactif et personnalisé",
          "Adapter les services aux besoins réels de la population",
          "Valoriser les compétences des agents et améliorer leur organisation",
          "Favoriser la proximité et la relation de confiance avec les usagers"
        ],
        message: "Un engagement pour un service public performant, accessible et à l'écoute de tous."
      },
      {
        id: 5,
        title: "Aucune fermeture de services ou de mairie",
        description: "La commune tient à rassurer ses habitants : aucun service municipal ni aucune mairie ne seront fermés.",
        objectifs: [
          "Garantir un accès constant aux services publics de proximité",
          "Maintenir la qualité de l'accueil et de l'accompagnement des administrés",
          "Assurer la continuité du lien entre la mairie et les habitants"
        ],
        message: "Un engagement fort pour la proximité et le service public."
      },
      {
        id: 6,
        title: "Transparence budgétaire et gestion prudente permettant de dégager des excédents",
        description: "La commune s'engage à mener une gestion rigoureuse et transparente de ses finances, afin de garantir une utilisation efficace et responsable des fonds publics.",
        objectifs: [
          "Publier régulièrement les comptes et les décisions budgétaires",
          "Adopter une gestion prudente pour maîtriser les dépenses",
          "Dégager des excédents pour financer des projets structurants",
          "Assurer la pérennité financière de la commune"
        ],
        message: "Une démarche de confiance pour construire l'avenir avec sérénité."
      },
      {
        id: 7,
        title: "Maîtrise de la fiscalité en limitant la hausse des taxes au maximum au niveau de l'inflation",
        description: "La commune s'engage à limiter au maximum la hausse des taxes locales, en veillant à ce qu'elle ne dépasse pas le taux de l'inflation.",
        objectifs: [
          "Protéger le budget des familles et des entreprises",
          "Gérer rigoureusement les finances communales",
          "Maintenir un équilibre entre qualité des services publics et charges fiscales raisonnables",
          "Favoriser une gestion transparente et responsable des deniers publics"
        ],
        message: "Un engagement clair pour une fiscalité maîtrisée et équitable."
      },
      {
        id: 8,
        title: "Édition d'un bulletin communal annuel, d'un bulletin municipal périodique et d'un guide de la commune",
        description: "La commune s'engage à publier un bulletin communal annuel, un bulletin municipal périodique et un guide de la commune.",
        objectifs: [
          "Assurer une information claire, complète et accessible à tous",
          "Valoriser la vie locale et les initiatives communales",
          "Faciliter l'accès aux services pour les habitants et les nouveaux arrivants"
        ],
        message: "Des supports essentiels pour renforcer le lien entre la mairie et la population."
      },
      {
        id: 9,
        title: "Communication de la vie communale sur les réseaux sociaux, le site internet et sur Panneau Pocket",
        description: "La commune renforce sa présence numérique pour vous informer en temps réel et faciliter l'échange avec les habitants.",
        objectifs: [
          "Garantir une information claire, accessible et instantanée",
          "Favoriser la participation citoyenne et l'interaction avec la mairie",
          "Moderniser la communication pour mieux répondre à vos attentes"
        ],
        message: "Restez connectés, restez informés, participez à la vie de votre commune !"
      },
      {
        id: 10,
        title: "Constitution d'une police municipale partagée avec d'autres communes",
        description: "Pour renforcer la sécurité et la présence sur le terrain, la commune s'engage dans la constitution d'une police municipale partagée avec plusieurs communes voisines.",
        objectifs: [
          "Mutualiser les ressources pour une meilleure efficacité",
          "Assurer une présence régulière et renforcée dans tous les territoires concernés",
          "Mieux prévenir les infractions et assurer la tranquillité publique",
          "Favoriser la coopération et le partage d'informations entre communes"
        ],
        message: "Une démarche collective au service de la sécurité et du bien-être de nos habitants."
      },
      {
        id: 11,
        title: "Création d'une fibre dédiée à la vidéoprotection et pose de nouvelles caméras",
        description: "La commune investit dans la création d'une fibre optique dédiée à la vidéoprotection et la pose de nouvelles caméras sur le territoire.",
        objectifs: [
          "Améliorer la surveillance et la sécurité publique",
          "Prévenir les actes de délinquance et incivilités",
          "Faciliter le travail des forces de l'ordre grâce à une infrastructure performante",
          "Assurer un cadre de vie plus serein pour tous les habitants"
        ],
        message: "Un engagement fort pour protéger et sécuriser notre commune."
      },
      {
        id: 12,
        title: "Campagnes de sensibilisation sur la propreté, les nuisances, le respect des règles du code de la route",
        description: "La commune lance des campagnes de sensibilisation pour encourager chacun à adopter des comportements responsables.",
        objectifs: [
          "Améliorer la qualité de vie dans nos quartiers",
          "Préserver notre environnement et notre cadre de vie",
          "Garantir la sécurité routière pour tous les usagers",
          "Favoriser la citoyenneté et le vivre-ensemble"
        ],
        message: "Ensemble, agissons pour une commune plus agréable et respectueuse."
      }
    ],
    politique: [
      {
        id: 13,
        title: "Poursuite de l'œuvre du Centre Communal d'Action Sociale",
        description: "La commune confirme son engagement à soutenir et développer les actions du CCAS, acteur essentiel de la solidarité locale.",
        objectifs: [
          "Accompagner les personnes en situation de vulnérabilité",
          "Favoriser l'accès aux droits et aux services sociaux",
          "Organiser des actions de prévention, d'aide alimentaire et d'inclusion",
          "Renforcer le lien social et le soutien aux habitants"
        ],
        message: "Un service de proximité au cœur de la solidarité communale, pour répondre aux besoins de chacun."
      },
      {
        id: 14,
        title: "Subvention à l'école pour les fournitures, les animations, les sorties et les projets scolaires",
        description: "La commune apporte une subvention dédiée à l'école afin de financer les fournitures scolaires, animations, sorties et projets.",
        objectifs: [
          "Faciliter l'accès à tous les élèves à des ressources variées",
          "Enrichir les expériences d'apprentissage en dehors de la classe",
          "Encourager la créativité et la curiosité des enfants",
          "Soutenir les équipes enseignantes dans leurs initiatives"
        ],
        message: "Un engagement concret pour une éducation de qualité et un avenir prometteur."
      },
      {
        id: 15,
        title: "Structuration d'un soutien scolaire pour les élèves",
        description: "La commune met en place un soutien scolaire structuré afin d'accompagner tous les élèves dans leur réussite éducative.",
        objectifs: [
          "Proposer des aides personnalisées adaptées aux besoins de chaque élève",
          "Offrir un cadre bienveillant pour renforcer la confiance et la motivation",
          "Favoriser l'égalité des chances et lutter contre le décrochage scolaire",
          "Mobiliser des intervenants qualifiés et des ressources pédagogiques variées"
        ],
        message: "Un engagement fort pour accompagner nos jeunes vers la réussite scolaire et l'épanouissement."
      },
      {
        id: 16,
        title: "Maintien du haut niveau de service du périscolaire et des centres aérés en fonction des besoins recensés auprès des familles",
        description: "La commune s'engage à maintenir un haut niveau de service pour le périscolaire et les centres aérés, en adaptant l'offre aux besoins réels des familles.",
        objectifs: [
          "Répondre aux attentes des parents en matière d'accueil, sécurité et activités",
          "Adapter les horaires et programmes en fonction des demandes recensées",
          "Garantir un environnement stimulant, bienveillant et sécurisant pour les enfants",
          "Soutenir les familles dans leur organisation quotidienne"
        ],
        message: "Un engagement pour un service de proximité performant, au plus près des besoins des habitants."
      },
      {
        id: 17,
        title: "Organisation d'un conseil municipal des jeunes pour l'élaboration d'un programme d'animation",
        description: "La commune organise la création d'un Conseil Municipal des Jeunes pour impliquer les jeunes dans la vie locale et co-construire un programme d'animations qui leur ressemble.",
        objectifs: [
          "Donner la parole aux jeunes habitants",
          "Encourager leur participation active et leur créativité",
          "Élaborer ensemble des activités et événements adaptés à leurs attentes",
          "Favoriser le lien intergénérationnel et l'engagement citoyen"
        ],
        message: "Un espace d'écoute, d'échange et d'action pour construire la commune de demain."
      },
      {
        id: 18,
        title: "Bourse aux permis de conduire pour les jeunes en échange d'un engagement citoyen",
        description: "La commune lance une bourse au permis de conduire destinée aux jeunes, en échange d'un engagement citoyen au service de la collectivité.",
        objectifs: [
          "Faciliter l'accès au permis de conduire pour les jeunes habitants",
          "Encourager la participation active à la vie locale à travers des actions citoyennes",
          "Favoriser la responsabilité, la solidarité et l'implication des jeunes dans la communauté"
        ],
        message: "Une initiative pour accompagner la mobilité tout en renforçant le lien social et la citoyenneté."
      },
      {
        id: 19,
        title: "Développer la maison de santé et accompagner l'installation de professionnels de santé",
        description: "La commune s'engage à renforcer l'offre de soins de proximité.",
        objectifs: [
          "Garantir un accès facile et rapide aux soins pour tous les habitants",
          "Favoriser la complémentarité des disciplines médicales et paramédicales",
          "Accompagner les praticiens dans leur installation pour attirer et retenir les talents",
          "Promouvoir un environnement de travail moderne et convivial"
        ],
        message: "Un engagement fort pour la santé de notre territoire et le bien-être de chacun."
      },
      {
        id: 20,
        title: "Accompagner les personnes en situation de handicap",
        description: "La commune s'engage à favoriser l'inclusion, l'autonomie et le bien-être des personnes en situation de handicap.",
        objectifs: [
          "Adapter les services et infrastructures pour garantir l'accessibilité à tous",
          "Proposer un soutien personnalisé et des solutions adaptées aux besoins",
          "Encourager la participation pleine et active à la vie sociale, culturelle et sportive",
          "Sensibiliser la communauté au respect et à la solidarité"
        ],
        message: "Parce que chaque citoyen mérite de vivre pleinement sa vie, la commune agit pour une société plus inclusive et respectueuse de la diversité."
      },
      {
        id: 21,
        title: "Accompagnement des familles endeuillées",
        description: "La commune s'engage à offrir un accompagnement respectueux et humain aux familles confrontées à la perte d'un proche.",
        objectifs: [
          "Apporter un soutien moral et administratif dans les moments difficiles",
          "Faciliter les démarches liées aux obsèques et au recueillement",
          "Mettre à disposition des ressources et un accompagnement personnalisé",
          "Favoriser un cadre de compassion et de dignité au sein de la communauté"
        ],
        message: "Parce que la solidarité et la bienveillance sont au cœur de notre engagement, nous sommes à vos côtés dans ces moments sensibles."
      },
      {
        id: 22,
        title: "Animation seniors avec « les rencontres du jeudi »",
        description: "La commune organise chaque semaine « Les Rencontres du Jeudi », une animation dédiée aux seniors pour partager des moments d'échange, de détente et de convivialité.",
        objectifs: [
          "Favoriser le lien social et lutter contre l'isolement",
          "Proposer des activités variées : jeux, discussions, ateliers, sorties…",
          "Offrir un espace chaleureux où chacun peut se retrouver et créer du lien"
        ],
        message: "Un rendez-vous hebdomadaire pour renforcer la solidarité et le bien-être de nos aînés."
      },
      {
        id: 23,
        title: "Distribution des colis de Noël pour les plus de 70 ans",
        description: "À l'occasion des fêtes de fin d'année, la commune organise la distribution de colis de Noël destinés aux habitants âgés de plus de 70 ans.",
        objectifs: [
          "Partager un moment de convivialité et de solidarité",
          "Marquer l'attention de la commune envers ses aînés",
          "Apporter un soutien chaleureux et symbolique en cette période festive"
        ],
        message: "Un geste simple pour réchauffer les cœurs et célébrer ensemble la magie de Noël."
      },
      {
        id: 24,
        title: "Projet de maison seniors avec lien intergénérationnel",
        description: "La commune prépare la création d'une maison dédiée aux seniors, pensée pour favoriser leur bien-être, leur autonomie et leur lien avec toutes les générations.",
        objectifs: [
          "Offrir un cadre de vie sécurisé, convivial et adapté aux besoins des personnes âgées",
          "Encourager les échanges et activités intergénérationnelles entre jeunes et seniors",
          "Créer un lieu de vie où solidarité et partage sont au centre du quotidien",
          "Favoriser l'intégration des seniors dans la vie locale et renforcer le lien social"
        ],
        message: "Un projet humain et solidaire, pour une commune plus accueillante et unie."
      },
      {
        id: 25,
        title: "Soutien financier et technique aux associations culturelles, sportives et patriotiques",
        description: "La commune apporte un accompagnement financier et technique aux associations culturelles, sportives et patriotiques qui font vivre notre territoire.",
        objectifs: [
          "Encourager les initiatives et projets associatifs",
          "Faciliter l'organisation d'activités variées pour tous les habitants",
          "Renforcer le tissu social et le lien intergénérationnel",
          "Valoriser notre patrimoine culturel et historique"
        ],
        message: "Un partenariat essentiel pour dynamiser la vie locale, favoriser la pratique sportive et promouvoir la mémoire collective."
      },
      {
        id: 26,
        title: "Aide aux événements organisés par les associations",
        description: "La commune est fière d'accompagner financièrement l'organisation des moments forts qui animent notre territoire tout au long de l'année.",
        objectifs: [
          "Encourager la vie associative et culturelle locale",
          "Offrir des événements conviviaux et accessibles à tous",
          "Renforcer le lien social et le sentiment d'appartenance à la communauté",
          "Dynamiser la vie locale en soutenant les initiatives des habitants"
        ],
        message: "Ensemble, faisons vibrer nos villages au rythme des fêtes et de la convivialité !"
      },
      {
        id: 27,
        title: "Rénovation de l'orgue de Saint Agnan en 2029 dans le cadre des 140 ans de l'église rénovée",
        description: "À l'occasion du 140ᵉ anniversaire de l'église rénovée de Saint Agnan, la commune est fière d'annoncer la rénovation complète de son orgue historique prévue pour 2029.",
        objectifs: [
          "Préserver ce patrimoine musical et culturel unique",
          "Restaurer la qualité sonore et la beauté de l'instrument",
          "Valoriser l'église comme lieu de patrimoine vivant et de rassemblements culturels"
        ],
        message: "Un hommage au passé, un souffle pour l'avenir."
      },
      {
        id: 28,
        title: "Soutien au développement de commerces, de services, au maraîchage et au magasin Mets fermiers",
        description: "La commune agit pour encourager le développement des commerces de proximité, des services essentiels, ainsi que des activités agricoles locales comme le maraîchage.",
        objectifs: [
          "Favoriser l'emploi et le dynamisme économique sur le territoire",
          "Offrir aux habitants une diversité de services et de produits de qualité",
          "Encourager les circuits courts et une alimentation durable",
          "Renforcer le lien entre producteurs, commerçants et consommateurs"
        ],
        message: "Un engagement collectif pour une économie locale vivante, responsable et solidaire."
      }
    ],
    urbanisation: [
      {
        id: 29,
        title: "Entretien des 16 km de voirie communale et des 18 bâtiments communaux",
        description: "La commune assure l'entretien régulier de ses infrastructures, essentielles à la qualité de vie et à la sécurité de ses habitants.",
        objectifs: [
          "Garantir des routes praticables, sûres et durables",
          "Préserver les équipements publics (écoles, mairie, salles, équipements sportifs…)",
          "Optimiser les coûts d'entretien par une gestion rigoureuse et préventive",
          "Offrir un service public de qualité au quotidien"
        ],
        message: "Entretenir, c'est préserver. Investir, c'est anticiper. Un engagement constant pour un patrimoine communal solide, fonctionnel et au service de tous."
      },
      {
        id: 30,
        title: "Entretien des espaces verts en développant la tonte raisonnée et la gestion différenciée",
        description: "La commune adapte l'entretien de ses espaces verts en mettant en place des pratiques plus durables.",
        objectifs: [
          "Favoriser le retour de la flore et de la faune locales",
          "Réduire l'empreinte environnementale de l'entretien (eau, carburants, bruit)",
          "Offrir un cadre de vie plus naturel et plus agréable",
          "Sensibiliser les habitants à une nouvelle relation avec le vivant"
        ],
        message: "Un entretien intelligent, pour des espaces publics plus vivants, plus durables, plus respectueux."
      },
      {
        id: 31,
        title: "Entretien du mobilier urbain, des aires de jeux et pavoisement de la commune",
        description: "La commune poursuit ses actions pour améliorer le quotidien des habitants à travers l'entretien du mobilier urbain, des aires de jeux et le pavoisement.",
        objectifs: [
          "Préserver un espace public propre, accueillant et sécurisé",
          "Valoriser l'image de la commune et renforcer le sentiment d'appartenance",
          "Offrir aux familles et aux visiteurs un environnement agréable et soigné"
        ],
        message: "Prendre soin de notre mobilier urbain, c'est prendre soin de notre cadre de vie."
      },
      {
        id: 32,
        title: "Réfection des chaussées des voiries communales selon le degré de dégradation",
        description: "La commune lance un programme de réfection des chaussées, priorisé en fonction du degré de dégradation constaté sur le réseau communal.",
        objectifs: [
          "Améliorer la sécurité des usagers (piétons, cyclistes, automobilistes)",
          "Préserver la qualité et la durabilité des infrastructures",
          "Assurer un cadre de vie plus agréable et plus fonctionnel",
          "Intervenir de manière raisonnée et efficace selon l'état réel des voiries"
        ],
        message: "Des routes plus sûres, mieux entretenues, pour tous."
      },
      {
        id: 33,
        title: "Aménagement de parkings selon les besoins résidentiels",
        description: "La commune engage l'aménagement de nouveaux parkings adaptés aux besoins résidentiels, afin d'améliorer le quotidien des habitants et de répondre aux évolutions du territoire.",
        objectifs: [
          "Faciliter le stationnement à proximité des logements",
          "Réduire la pression sur la voirie et sécuriser les accès",
          "Offrir des solutions durables et intégrées dans l'environnement urbain",
          "Mieux organiser les flux et améliorer la qualité de vie dans les quartiers"
        ],
        message: "Un stationnement plus fonctionnel, plus apaisé, au service des habitants."
      },
      {
        id: 34,
        title: "Aménagement des allées de l'ancien cimetière de Saint Agnan et extension du nouveau",
        description: "La commune poursuit l'entretien et l'adaptation de ses espaces de recueillement avec l'aménagement des allées de l'ancien cimetière et l'extension du nouveau.",
        objectifs: [
          "Offrir aux familles un lieu de mémoire mieux entretenu et plus accessible",
          "Anticiper l'évolution démographique et les besoins en sépultures",
          "Préserver un environnement calme, harmonieux et propice au recueillement"
        ],
        message: "Une démarche empreinte de respect, tournée vers les familles et les générations futures."
      },
      {
        id: 35,
        title: "Sécurisation des carrefours et voies les plus accidentogènes",
        description: "La commune agit pour améliorer la sécurité routière en lançant des travaux de sécurisation des carrefours et des voies identifiées comme les plus accidentogènes.",
        objectifs: [
          "Réduire significativement les risques d'accidents",
          "Protéger les piétons, les cyclistes et les automobilistes",
          "Améliorer la lisibilité et la fluidité des circulations",
          "Favoriser une conduite apaisée et responsable"
        ],
        message: "La sécurité de toutes et tous est une priorité. Ces travaux sont menés dans une démarche de prévention, pour un espace public plus sûr, plus fluide et plus respectueux de chacun."
      },
      {
        id: 36,
        title: "Extension de l'école avec la création de classe et salles d'activités spécifiques",
        description: "La commune investit dans l'extension de l'école afin d'accompagner l'évolution démographique et d'améliorer les conditions d'apprentissage.",
        objectifs: [
          "Répondre à la hausse des effectifs scolaires",
          "Favoriser un enseignement de qualité dans un cadre adapté",
          "Offrir aux enfants un lieu stimulant, fonctionnel et épanouissant"
        ],
        message: "Parce que l'école est au cœur de notre avenir, nous construisons aujourd'hui les conditions de la réussite de demain."
      },
      {
        id: 37,
        title: "Transformation de la ferme, rue du Château en un espace logements, bureaux, services et santé",
        description: "La commune engage la transformation de l'ancienne ferme située rue du Château en un espace multifonctionnel regroupant logements, bureaux, services et santé.",
        objectifs: [
          "Valoriser le patrimoine bâti en lui donnant une nouvelle vie",
          "Répondre aux besoins en logements et services de la population",
          "Créer un lieu vivant, accessible, et ouvert sur le village",
          "Favoriser les liens intergénérationnels et la mixité d'usages"
        ],
        message: "Un projet d'avenir, au croisement du logement, de l'économie locale et du bien-être des habitants."
      },
      {
        id: 38,
        title: "Création d'une salle polyvalente et culturelle répondant aux besoins des associations et des familles",
        description: "La commune lance la création d'une salle polyvalente et culturelle pensée pour répondre aux besoins des associations, des familles et de tous les habitants.",
        objectifs: [
          "Offrir un lieu adapté à la vie associative, culturelle et citoyenne",
          "Accueillir des événements variés : spectacles, réunions, fêtes familiales, ateliers, expositions…",
          "Renforcer le lien social et encourager la participation de tous"
        ],
        message: "Un équipement structurant au service de la convivialité, de la culture et du vivre-ensemble."
      },
      {
        id: 39,
        title: "Aménagement d'aire de jeux, de City Stade et Pump Track",
        description: "La commune aménage une aire de jeux pour les plus jeunes, un City Stade pour les sports collectifs et un Pump Track pour les amateurs de vélo, trottinette et roller.",
        objectifs: [
          "Offrir à tous les âges des espaces ludiques et sportifs accessibles",
          "Encourager l'activité physique, la convivialité et les rencontres",
          "Créer des lieux de vie modernes, attractifs et intergénérationnels"
        ],
        message: "Un projet pour les enfants, les ados, les familles… et tous ceux qui aiment bouger !"
      },
      {
        id: 40,
        title: "Révision du plan local d'urbanisme pour un développement raisonné et maîtrisé de la commune",
        description: "La commune engage la révision de son Plan Local d'Urbanisme (PLU) pour adapter son territoire aux enjeux d'aujourd'hui et de demain.",
        objectifs: [
          "Accompagner un développement raisonné et maîtrisé de la commune",
          "Préserver l'identité rurale, les espaces naturels et les terres agricoles",
          "Répondre aux besoins en logements, équipements, mobilités et services",
          "Intégrer pleinement les enjeux écologiques, climatiques et paysagers"
        ],
        message: "Un urbanisme au service du bien commun, qui concilie croissance, qualité de vie et protection de l'environnement."
      },
      {
        id: 41,
        title: "Acquisition foncière en lien avec le développement du Plan local d'Urbanisme",
        description: "Dans le cadre du développement du Plan Local d'Urbanisme (PLU), la commune engage une politique d'acquisition foncière stratégique.",
        objectifs: [
          "Anticiper et accompagner l'évolution du territoire",
          "Préserver les espaces naturels et agricoles",
          "Favoriser un développement urbain cohérent, durable et équilibré",
          "Permettre la réalisation future de projets d'intérêt général"
        ],
        message: "Un urbanisme maîtrisé, au service d'un cadre de vie de qualité et d'un aménagement durable."
      },
      {
        id: 42,
        title: "Poursuivre l'œuvre pédagogique du Musée Naturel Jean-Marie Pelt",
        description: "La commune s'engage à faire vivre et à développer l'héritage du Musée Naturel Jean-Marie Pelt, en poursuivant sa mission essentielle : éduquer, émerveiller et sensibiliser à la nature.",
        objectifs: [
          "Transmettre les savoirs naturalistes aux jeunes générations",
          "Faire découvrir la richesse de notre biodiversité locale",
          "Promouvoir une relation respectueuse et durable avec le vivant",
          "Encourager la curiosité, l'observation et l'éveil à l'environnement"
        ],
        message: "Ensemble, faisons de la nature un savoir partagé, un patrimoine vivant, une source d'avenir"
      },
      {
        id: 43,
        title: "Création d'une voie verte pour les déplacements doux avec la CCHCPP",
        description: "En partenariat avec la CCHCPP, la commune s'engage pour une mobilité plus respectueuse de l'environnement avec la création d'une voie verte.",
        objectifs: [
          "Un itinéraire sécurisé, apaisé et sans voiture",
          "Une alternative saine et pratique à la voiture",
          "Un lien entre les communes, les écoles, les équipements et les lieux de vie",
          "Un cadre agréable pour se déplacer, se promener ou faire du sport"
        ],
        message: "Un projet structurant pour relier nos territoires, tout en favorisant la qualité de vie et la transition écologique."
      },
      {
        id: 44,
        title: "Soutenir les liens de mobilité pour des connexions avec le Mettis",
        description: "La commune renforce les liens de mobilité pour faciliter les connexions avec le réseau Mettis.",
        objectifs: [
          "Offrir des alternatives pratiques à la voiture individuelle",
          "Favoriser l'accès aux services, à l'emploi et aux loisirs",
          "Encourager les mobilités durables et intermodales"
        ],
        message: "Des connexions plus fluides pour une mobilité plus simple, plus écologique et plus accessible à tous."
      },
      {
        id: 45,
        title: "Mise en service d'un vélobus",
        description: "La commune met en service un vélobus : un trajet sécurisé et encadré, permettant aux enfants de se rendre à l'école à vélo, en groupe.",
        objectifs: [
          "Encourager les mobilités douces dès le plus jeune âge",
          "Réduire le trafic automobile aux abords des écoles",
          "Favoriser l'autonomie, la sécurité et la convivialité",
          "Agir concrètement pour la transition écologique"
        ],
        message: "Un mode de transport écologique, ludique et bon pour la santé."
      },
      {
        id: 46,
        title: "Plantation d'arbres pour favoriser les îlots de fraîcheur",
        description: "Face aux épisodes de fortes chaleurs de plus en plus fréquents, la commune agit en plantant de nouveaux arbres pour créer de véritables îlots de fraîcheur.",
        objectifs: [
          "Rafraîchir l'air naturellement",
          "Offrir de l'ombre dans les espaces publics",
          "Préserver la santé des habitants, notamment les plus vulnérables",
          "Renforcer la biodiversité et embellir notre cadre de vie"
        ],
        message: "Planter aujourd'hui, c'est protéger demain. La nature est notre meilleure alliée face au changement climatique"
      },
      {
        id: 47,
        title: "Acquérir et reboiser les terrains en friches et replanter les haies",
        description: "La commune agit pour renforcer la biodiversité et lutter contre les effets du changement climatique en acquérant et reboisant des terrains en friche et en replantant des haies.",
        objectifs: [
          "Restaurer des écosystèmes riches et variés",
          "Offrir des refuges à la faune locale",
          "Préserver la qualité des sols et de l'eau",
          "Lutter contre l'érosion et stocker du carbone"
        ],
        message: "Agir pour la biodiversité, c'est agir pour notre avenir commun."
      },
      {
        id: 48,
        title: "Création d'un jardin partagé et pédagogique",
        description: "La commune crée un jardin partagé et pédagogique ouvert à tous les habitants, pour cultiver ensemble et transmettre les savoirs du jardinage.",
        objectifs: [
          "Favoriser les liens sociaux et intergénérationnels",
          "Sensibiliser à l'environnement et à l'alimentation durable",
          "Offrir un espace de détente et de partage au cœur du village",
          "Encourager l'autonomie alimentaire et les pratiques écologiques"
        ],
        message: "Cultivons ensemble notre territoire et nos liens."
      },
      {
        id: 49,
        title: "Installation de ruches communales et sensibilisation à la protection des abeilles",
        description: "La commune installe des ruches communales et organise des actions de sensibilisation à la protection des abeilles et des pollinisateurs.",
        objectifs: [
          "Protéger et favoriser la biodiversité locale",
          "Sensibiliser les habitants à l'importance des pollinisateurs",
          "Produire un miel local de qualité",
          "Éduquer les enfants à la protection de l'environnement"
        ],
        message: "Protégeons nos abeilles, protégeons notre avenir."
      },
      {
        id: 50,
        title: "Développement de l'éclairage public LED et réduction de la pollution lumineuse",
        description: "La commune modernise son éclairage public en installant des LED et met en place des mesures pour réduire la pollution lumineuse.",
        objectifs: [
          "Réduire la consommation énergétique et les coûts",
          "Préserver la biodiversité nocturne",
          "Améliorer la qualité du ciel étoilé",
          "Moderniser les infrastructures communales"
        ],
        message: "Un éclairage intelligent pour une commune plus durable."
      }
    ]
  };

  const sections = [
    {
      id: 'proximite',
      title: 'Proximité des élus et des services avec les habitants',
      subtitle: 'De l\'écoute, de la transparence et de la concertation',
      icon: Users,
      color: 'bg-blue-600',
      engagements: engagements.proximite
    },
    {
      id: 'politique',
      title: 'Politique de la famille, économie, vie associative et culturelle',
      subtitle: 'Avancer ensemble main dans la main',
      icon: Heart,
      color: 'bg-green-600',
      engagements: engagements.politique
    },
    {
      id: 'urbanisation',
      title: 'Urbanisation et Aménagement',
      subtitle: 'La qualité de vie à préserver',
      icon: Building,
      color: 'bg-orange-600',
      engagements: engagements.urbanisation
    }
  ];

  const currentSection = sections.find(section => section.id === activeTab);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-black">
            Programme 2026-2032
          </h1>
          <p className="text-xl md:text-2xl text-black">
            Nos 50 engagements pour l'avenir de Ogy-Montoy-Flanville
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-0">
            {sections.map((section, index) => {
              const IconComponent = section.icon;
              const isActive = activeTab === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveTab(section.id)}
                  className={`flex-1 max-w-sm flex flex-col items-center space-y-2 py-4 sm:py-6 px-3 sm:px-4 font-medium text-xs sm:text-sm transition-all duration-300 relative ${
                    isActive
                      ? `${section.color} text-white shadow-lg transform scale-105`
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-800'
                  } ${index === 0 ? 'rounded-t-xl sm:rounded-l-xl sm:rounded-tr-none' : ''} ${index === sections.length - 1 ? 'rounded-b-xl sm:rounded-r-xl sm:rounded-bl-none' : ''} ${index === 1 && sections.length === 3 ? 'sm:rounded-none' : ''}`}
                >
                  <IconComponent className="h-6 w-6 sm:h-8 sm:w-8" />
                  <span className="text-center leading-tight px-2">
                    {section.id === 'proximite' ? 'Proximité des élus et des services avec les habitants' : 
                     section.id === 'politique' ? 'Politique de la famille, économie, vie associative et culturelle' : 
                     'Urbanisation et Aménagement'}
                  </span>
                  {isActive && (
                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-current hidden sm:block"></div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {currentSection && (
          <>
            {/* Section Header */}
            <div className="text-center mb-12">
              <div className={`inline-flex items-center justify-center w-16 h-16 ${currentSection.color} text-white rounded-full mb-4`}>
                <currentSection.icon className="h-8 w-8" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {currentSection.title}
              </h2>
              <p className="text-xl text-gray-600">
                {currentSection.subtitle}
              </p>
            </div>

            {/* Engagements List */}
            <div className="space-y-3 sm:space-y-4">
              {currentSection.engagements.map((engagement) => (
                <div key={engagement.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                  <button
                    onClick={() => toggleEngagement(engagement.id)}
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 text-left hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3 sm:space-x-4 flex-1 min-w-0">
                        <div className={`flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 ${currentSection.color} text-white rounded-full text-xs sm:text-sm font-bold flex-shrink-0`}>
                          {engagement.id}
                        </div>
                        <h3 className="text-sm sm:text-lg font-semibold text-gray-900 pr-2 sm:pr-4 leading-tight">
                          {engagement.title}
                        </h3>
                      </div>
                      {expandedEngagement === engagement.id ? (
                        <ChevronUp className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 flex-shrink-0" />
                      ) : (
                        <ChevronDown className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 flex-shrink-0" />
                      )}
                    </div>
                  </button>
                  
                  {expandedEngagement === engagement.id && (
                    <div className="px-4 sm:px-6 pb-4 sm:pb-6 border-t border-gray-100">
                      <div className="pt-3 sm:pt-4 space-y-3 sm:space-y-4">
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                          {engagement.description}
                        </p>
                        
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2 flex items-center text-sm sm:text-base">
                            🎯 Objectifs :
                          </h4>
                          <ul className="space-y-1">
                            {engagement.objectifs.map((objectif, index) => (
                              <li key={index} className="flex items-start space-x-2 text-sm sm:text-base text-gray-700">
                                <span className="text-green-500 mt-1 text-xs sm:text-sm">✔️</span>
                                <span>{objectif}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div className={`p-3 sm:p-4 ${currentSection.color} bg-opacity-10 rounded-lg`}>
                          <p className="text-sm sm:text-base text-gray-800 font-medium">
                            🤝 {engagement.message}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* CTA Section */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Rejoignez notre mouvement
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Ensemble, construisons l'avenir de Ogy-Montoy-Flanville. Votre engagement fait la différence.
          </p>
          <button className="bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors">
            Participer à la campagne
          </button>
        </div>
      </div>
    </div>
  );
};

export default Programme;

