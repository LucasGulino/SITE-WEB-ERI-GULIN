import { Mail, Phone, Facebook } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Textarea } from '../components/ui/textarea'
import { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Création du lien mailto avec les données du formulaire
    const subject = encodeURIComponent(`Message de ${formData.nom}`)
    const body = encodeURIComponent(`
Nom: ${formData.nom}
Email: ${formData.email}

Message:
${formData.message}
    `)
    
    window.location.href = `mailto:contact.omf2026@gmail.com?subject=${subject}&body=${body}`
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-ogy-blue to-ogy-green text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-black">
              Contactez-nous
            </h1>
            <p className="text-xl md:text-2xl text-black max-w-3xl mx-auto">
              Nous sommes à votre écoute pour construire ensemble l'avenir d'Ogy-Montoy-Flanville
            </p>
          </div>
        </div>
      </section>

      {/* Section Contact */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Informations de contact */}
            <div>
              <h2 className="text-3xl font-bold text-black mb-8">
                Nos coordonnées
              </h2>
              
              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-ogy-blue rounded-full flex items-center justify-center">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black mb-2">Email</h3>
                    <a 
                      href="mailto:contact.omf2026@gmail.com" 
                      className="text-ogy-blue hover:text-ogy-blue-dark text-lg"
                    >
                      contact.omf2026@gmail.com
                    </a>
                  </div>
                </div>

                {/* Téléphone */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-ogy-green rounded-full flex items-center justify-center">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black mb-2">Téléphone</h3>
                    <a 
                      href="tel:0608696718" 
                      className="text-ogy-green hover:text-ogy-green-dark text-lg"
                    >
                      06 08 69 67 18
                    </a>
                  </div>
                </div>

                {/* Réseaux sociaux */}
                <div className="pt-8">
                  <h3 className="text-xl font-bold text-black mb-4">Suivez-nous</h3>
                  <div className="flex space-x-4">
                    <a 
                      href="https://www.facebook.com/eric.gulino.9/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                    >
                      <Facebook className="h-6 w-6 text-white" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Formulaire de contact */}
            <div>
              <h2 className="text-3xl font-bold text-black mb-8">
                Envoyez-nous un message
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="nom" className="block text-sm font-medium text-black mb-2">
                    Nom complet *
                  </label>
                  <Input
                    type="text"
                    id="nom"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    required
                    className="w-full"
                    placeholder="Votre nom et prénom"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-black mb-2">
                    Email *
                  </label>
                  <Input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full"
                    placeholder="votre.email@exemple.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-black mb-2">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full"
                    placeholder="Votre message, vos questions, vos suggestions..."
                  />
                </div>

                <Button 
                  type="submit"
                  className="w-full bg-ogy-orange hover:bg-ogy-orange-dark text-white py-3 text-lg rounded-ogy"
                >
                  Envoyer le message
                </Button>
              </form>

              <p className="text-sm text-black mt-4">
                * Champs obligatoires. Votre message sera envoyé directement à notre équipe.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section CTA */}
      <section className="py-16 bg-gradient-to-r from-ogy-blue to-ogy-green text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-6 text-black">
            Rejoignez notre mouvement
          </h3>
          <p className="text-xl mb-8 text-black max-w-3xl mx-auto">
            Ensemble, construisons l'avenir d'Ogy-Montoy-Flanville. 
            Votre engagement fait la différence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-ogy-orange hover:bg-ogy-orange-dark text-white px-8 py-3 text-lg rounded-ogy">
              <a href="/participer">Participer à la campagne</a>
            </Button>
            <Button className="bg-white text-ogy-blue hover:bg-gray-100 px-8 py-3 text-lg rounded-ogy">
              <a href="/programme">Découvrir le programme</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact

