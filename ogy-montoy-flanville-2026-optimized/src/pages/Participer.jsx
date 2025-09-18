import { useState } from 'react'
import { User, Mail, Phone, MapPin, Check, Users, Lightbulb, Calendar, UserPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Participer = () => {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    adresse: '',
    roles: [],
    message: '',
    rgpd: false
  })

  const roles = [
    {
      id: 'benevole',
      title: "Bénévole de campagne",
      description: "Participez aux actions de terrain, distribution de tracts, collage d'affiches",
      icon: <Users className="h-8 w-8 text-ogy-blue" />,
      color: "border-ogy-blue bg-blue-50"
    },
    {
      id: 'contributeur',
      title: "Contributeur citoyen",
      description: "Proposez des idées, participez aux réflexions sur le programme",
      icon: <Lightbulb className="h-8 w-8 text-ogy-orange" />,
      color: "border-ogy-orange bg-orange-50"
    },
    {
      id: 'organisateur',
      title: "Organisateur d'événements",
      description: "Aidez à organiser les réunions publiques et événements de campagne",
      icon: <Calendar className="h-8 w-8 text-ogy-green" />,
      color: "border-ogy-green bg-green-50"
    },
    {
      id: 'soutien',
      title: "Soutien et parrain",
      description: "Apportez votre soutien public et parrainez notre liste",
      icon: <UserPlus className="h-8 w-8 text-ogy-blue" />,
      color: "border-ogy-blue bg-blue-50"
    }
  ]

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleRoleChange = (roleId) => {
    setFormData(prev => ({
      ...prev,
      roles: prev.roles.includes(roleId)
        ? prev.roles.filter(id => id !== roleId)
        : [...prev.roles, roleId]
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Ici on pourrait envoyer les données à un serveur
    alert('Merci pour votre engagement ! Nous vous contacterons bientôt.')
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-ogy-green text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Participez à la campagne
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-green-100 max-w-4xl mx-auto">
              Rejoignez le mouvement et participez à la construction de l'avenir de votre commune.<br />
              Votre engagement compte. Il y a une place pour vous dans notre projet collectif.
            </p>
          </div>
        </div>
      </section>

      {/* Rôles Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-ogy-gray mb-12">
            Comment vous engager ?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {roles.map((role) => (
              <div 
                key={role.id}
                className={`p-8 rounded-ogy-lg border-2 ${role.color} hover:shadow-lg transition-all duration-300 cursor-pointer ${
                  formData.roles.includes(role.id) ? 'ring-2 ring-offset-2 ring-ogy-blue' : ''
                }`}
                onClick={() => handleRoleChange(role.id)}
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    {role.icon}
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold text-ogy-gray">
                        {role.title}
                      </h3>
                      {formData.roles.includes(role.id) && (
                        <Check className="h-6 w-6 text-ogy-green" />
                      )}
                    </div>
                    <p className="text-black">
                      {role.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulaire Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-ogy-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-center text-ogy-gray mb-8">
              Formulaire d'engagement
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Informations personnelles */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="nom" className="block text-sm font-medium text-ogy-gray mb-2">
                    Nom *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      id="nom"
                      name="nom"
                      required
                      value={formData.nom}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-ogy focus:ring-2 focus:ring-ogy-blue focus:border-transparent"
                      placeholder="Votre nom"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="prenom" className="block text-sm font-medium text-ogy-gray mb-2">
                    Prénom *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      id="prenom"
                      name="prenom"
                      required
                      value={formData.prenom}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-ogy focus:ring-2 focus:ring-ogy-blue focus:border-transparent"
                      placeholder="Votre prénom"
                    />
                  </div>
                </div>
              </div>

              {/* Email et téléphone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-ogy-gray mb-2">
                    Email *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-ogy focus:ring-2 focus:ring-ogy-blue focus:border-transparent"
                      placeholder="votre.email@exemple.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="telephone" className="block text-sm font-medium text-ogy-gray mb-2">
                    Téléphone
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="tel"
                      id="telephone"
                      name="telephone"
                      value={formData.telephone}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-ogy focus:ring-2 focus:ring-ogy-blue focus:border-transparent"
                      placeholder="06 12 34 56 78"
                    />
                  </div>
                </div>
              </div>

              {/* Adresse */}
              <div>
                <label htmlFor="adresse" className="block text-sm font-medium text-ogy-gray mb-2">
                  Adresse
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-4 h-5 w-5 text-gray-400" />
                  <textarea
                    id="adresse"
                    name="adresse"
                    rows={3}
                    value={formData.adresse}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-ogy focus:ring-2 focus:ring-ogy-blue focus:border-transparent"
                    placeholder="Votre adresse complète"
                  />
                </div>
              </div>

              {/* Message libre */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-ogy-gray mb-2">
                  Message libre
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-ogy focus:ring-2 focus:ring-ogy-blue focus:border-transparent"
                  placeholder="Partagez vos idées, motivations ou questions..."
                />
              </div>

              {/* RGPD */}
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="rgpd"
                  name="rgpd"
                  required
                  checked={formData.rgpd}
                  onChange={handleInputChange}
                  className="mt-1 h-4 w-4 text-ogy-blue focus:ring-ogy-blue border-gray-300 rounded"
                />
                <label htmlFor="rgpd" className="text-sm text-black">
                  J'accepte que mes données personnelles soient utilisées pour me contacter dans le cadre de cette campagne municipale. 
                  Ces données ne seront pas transmises à des tiers et vous pouvez demander leur suppression à tout moment. *
                </label>
              </div>

              {/* Bouton de soumission */}
              <div className="text-center pt-6">
                <Button 
                  type="submit"
                  className="bg-ogy-blue hover:bg-ogy-blue-dark text-white px-12 py-4 text-lg rounded-ogy"
                  disabled={!formData.rgpd || !formData.nom || !formData.prenom || !formData.email}
                >
                  Je m'engage
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Section informative */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold text-ogy-gray mb-6">
            Pourquoi nous rejoindre ?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-ogy-lg shadow-md">
              <div className="w-12 h-12 bg-ogy-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-ogy-gray mb-3">Faire la différence</h4>
              <p className="text-black">Votre engagement contribue directement à l'amélioration de la vie dans notre commune</p>
            </div>
            
            <div className="bg-white p-6 rounded-ogy-lg shadow-md">
              <div className="w-12 h-12 bg-ogy-green rounded-full flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="h-6 w-6 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-ogy-gray mb-3">Partager vos idées</h4>
              <p className="text-black">Vos propositions et votre expertise enrichissent notre projet collectif</p>
            </div>
            
            <div className="bg-white p-6 rounded-ogy-lg shadow-md">
              <div className="w-12 h-12 bg-ogy-orange rounded-full flex items-center justify-center mx-auto mb-4">
                <UserPlus className="h-6 w-6 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-ogy-gray mb-3">Créer du lien</h4>
              <p className="text-black">Rencontrez d'autres citoyens engagés et tissez des liens durables</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Participer

