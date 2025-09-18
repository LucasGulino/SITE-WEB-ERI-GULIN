import { Scale, Shield, Eye, Mail, MapPin } from 'lucide-react'

const MentionsLegales = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-ogy-blue to-ogy-green text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Scale className="h-16 w-16 mx-auto mb-6 text-white" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Mentions Légales
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Informations légales relatives au site de campagne municipale Ogy-Montoy-Flanville 2026
            </p>
          </div>
        </div>
      </section>

      {/* Contenu des mentions légales */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-ogy-xl shadow-lg p-8 space-y-8">
            
            {/* Éditeur du site */}
            <div>
              <div className="flex items-center mb-4">
                <MapPin className="h-6 w-6 text-ogy-blue mr-3" />
                <h2 className="text-2xl font-bold text-ogy-gray">Éditeur du site</h2>
              </div>
              <div className="bg-gray-50 p-6 rounded-ogy">
                <p className="mb-2"><strong>Nom :</strong> Liste "Ogy-Montoy-Flanville 2026 - Unie, Innovante, Solidaire"</p>
                <p className="mb-2"><strong>Responsable de publication :</strong> Eric Gulino</p>
                <p className="mb-2"><strong>Adresse :</strong> Mairie d'Ogy-Montoy-Flanville, Place de la Mairie, 57645 Ogy-Montoy-Flanville</p>
                <p className="mb-2"><strong>Email :</strong> municipales.OMF@gmail.com</p>
                <p className="mb-2"><strong>Téléphone :</strong> 06 06 06 06 06</p>
                <p><strong>Statut :</strong> Site de campagne électorale - Élections municipales 2026</p>
              </div>
            </div>

            {/* Hébergement */}
            <div>
              <div className="flex items-center mb-4">
                <Shield className="h-6 w-6 text-ogy-green mr-3" />
                <h2 className="text-2xl font-bold text-ogy-gray">Hébergement</h2>
              </div>
              <div className="bg-gray-50 p-6 rounded-ogy">
                <p className="mb-2"><strong>Hébergeur :</strong> Netlify, Inc.</p>
                <p className="mb-2"><strong>Adresse :</strong> 2325 3rd Street, Suite 296, San Francisco, CA 94107, États-Unis</p>
                <p><strong>Site web :</strong> <a href="https://www.netlify.com" className="text-ogy-blue hover:underline" target="_blank" rel="noopener noreferrer">www.netlify.com</a></p>
              </div>
            </div>

            {/* Propriété intellectuelle */}
            <div>
              <div className="flex items-center mb-4">
                <Eye className="h-6 w-6 text-ogy-orange mr-3" />
                <h2 className="text-2xl font-bold text-ogy-gray">Propriété intellectuelle</h2>
              </div>
              <div className="space-y-4">
                <p className="text-black leading-relaxed">
                  L'ensemble de ce site relève de la législation française et internationale sur le droit d'auteur et la propriété intellectuelle. 
                  Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.
                </p>
                <p className="text-black leading-relaxed">
                  La reproduction de tout ou partie de ce site sur un support électronique quel qu'il soit est formellement interdite 
                  sauf autorisation expresse du responsable de publication.
                </p>
                <p className="text-black leading-relaxed">
                  Les marques et logos figurant sur le site sont déposés par les sociétés qui en sont propriétaires.
                </p>
              </div>
            </div>

            {/* Protection des données personnelles */}
            <div>
              <div className="flex items-center mb-4">
                <Shield className="h-6 w-6 text-ogy-blue mr-3" />
                <h2 className="text-2xl font-bold text-ogy-gray">Protection des données personnelles</h2>
              </div>
              <div className="space-y-4">
                <p className="text-black leading-relaxed">
                  Conformément à la loi "Informatique et Libertés" du 6 janvier 1978 modifiée et au Règlement Général sur la Protection des Données (RGPD), 
                  vous disposez d'un droit d'accès, de rectification, de suppression et d'opposition aux données personnelles vous concernant.
                </p>
                <p className="text-black leading-relaxed">
                  Les informations recueillies via les formulaires de contact et de participation sont destinées exclusivement à la gestion de la campagne électorale 
                  et ne seront en aucun cas transmises à des tiers sans votre consentement explicite.
                </p>
                <p className="text-black leading-relaxed">
                  Pour exercer vos droits, vous pouvez nous contacter à l'adresse : 
                  <a href="mailto:municipales.OMF@gmail.com" className="text-ogy-blue hover:underline ml-1">municipales.OMF@gmail.com</a>
                </p>
              </div>
            </div>

            {/* Cookies */}
            <div>
              <div className="flex items-center mb-4">
                <Eye className="h-6 w-6 text-ogy-green mr-3" />
                <h2 className="text-2xl font-bold text-ogy-gray">Cookies</h2>
              </div>
              <div className="space-y-4">
                <p className="text-black leading-relaxed">
                  Ce site utilise des cookies techniques nécessaires à son bon fonctionnement. Ces cookies ne collectent aucune donnée personnelle 
                  et ne sont pas utilisés à des fins de traçage ou de publicité.
                </p>
                <p className="text-black leading-relaxed">
                  Vous pouvez configurer votre navigateur pour refuser les cookies, mais cela pourrait affecter le bon fonctionnement du site.
                </p>
              </div>
            </div>

            {/* Responsabilité */}
            <div>
              <div className="flex items-center mb-4">
                <Scale className="h-6 w-6 text-ogy-orange mr-3" />
                <h2 className="text-2xl font-bold text-ogy-gray">Responsabilité</h2>
              </div>
              <div className="space-y-4">
                <p className="text-black leading-relaxed">
                  Les informations contenues sur ce site sont aussi précises que possible et le site est périodiquement remis à jour, 
                  mais peut toutefois contenir des inexactitudes, des omissions ou des lacunes.
                </p>
                <p className="text-black leading-relaxed">
                  Si vous constatez une lacune, erreur ou ce qui parait être un dysfonctionnement, merci de bien vouloir le signaler par email 
                  à l'adresse <a href="mailto:municipales.OMF@gmail.com" className="text-ogy-blue hover:underline">municipales.OMF@gmail.com</a> 
                  en décrivant le problème de la manière la plus précise possible.
                </p>
                <p className="text-black leading-relaxed">
                  Tout contenu téléchargé se fait aux risques et périls de l'utilisateur et sous sa seule responsabilité.
                </p>
              </div>
            </div>

            {/* Liens hypertextes */}
            <div>
              <div className="flex items-center mb-4">
                <Eye className="h-6 w-6 text-ogy-blue mr-3" />
                <h2 className="text-2xl font-bold text-ogy-gray">Liens hypertextes</h2>
              </div>
              <div className="space-y-4">
                <p className="text-black leading-relaxed">
                  Les liens hypertextes mis en place dans le cadre du présent site web en direction d'autres ressources présentes sur le réseau Internet 
                  ne sauraient engager la responsabilité de l'éditeur du site.
                </p>
                <p className="text-black leading-relaxed">
                  Les utilisateurs du site sont tenus de respecter la législation en vigueur, les bonnes mœurs et l'ordre public.
                </p>
              </div>
            </div>

            {/* Droit applicable */}
            <div>
              <div className="flex items-center mb-4">
                <Scale className="h-6 w-6 text-ogy-green mr-3" />
                <h2 className="text-2xl font-bold text-ogy-gray">Droit applicable</h2>
              </div>
              <div className="space-y-4">
                <p className="text-black leading-relaxed">
                  Le présent site et les présentes mentions légales sont régis par le droit français. 
                  Tout litige sera de la compétence exclusive des tribunaux français.
                </p>
                <p className="text-black leading-relaxed">
                  <strong>Date de dernière mise à jour :</strong> Juillet 2025
                </p>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-gradient-to-r from-ogy-blue to-ogy-green p-6 rounded-ogy text-white">
              <div className="flex items-center mb-4">
                <Mail className="h-6 w-6 mr-3" />
                <h2 className="text-xl font-bold">Contact</h2>
              </div>
              <p className="mb-2">
                Pour toute question relative aux présentes mentions légales ou au site en général :
              </p>
              <p className="font-semibold">
                Email : <a href="mailto:municipales.OMF@gmail.com" className="underline hover:no-underline">municipales.OMF@gmail.com</a>
              </p>
              <p className="font-semibold">
                Téléphone : 06 06 06 06 06
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default MentionsLegales

