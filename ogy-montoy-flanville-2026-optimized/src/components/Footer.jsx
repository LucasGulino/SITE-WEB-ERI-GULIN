import { Link } from 'react-router-dom'
import { Mail, Phone, Facebook } from 'lucide-react'
import logo from '../assets/logo-omf-2026.png'

const Footer = () => {
  const navigationSecondaire = [
    { name: 'Accueil', href: '/' },
    { name: 'Programme', href: '/programme' },
    { name: 'Quartiers', href: '/quartiers' },
    { name: 'Candidats', href: '/candidats' },
    { name: 'Participer', href: '/participer' },
    { name: 'Docs de campagne', href: '/documents' },
    { name: 'Bilan', href: '/bilan' },
    { name: 'Agenda', href: '/agenda' },
    { name: 'Contact', href: '/contact' }
  ]

  return (
    <footer className="bg-ogy-gray text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Logo et slogan */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src={logo} 
                alt="Ogy-Montoy-Flanville 2026" 
                className="h-16 w-auto"
              />
              <div>
                <div className="text-xl font-bold">
                  OGY-MONTOY-FLANVILLE
                </div>
                <div className="text-lg text-ogy-blue font-medium">
                  Unie, Innovante, Solidaire
                </div>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Elections municipales – Mars 2026<br />
              Une équipe, un projet porteur d'avenir
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2">
              {navigationSecondaire.map((item) => (
                <li key={item.name}>
                  <Link 
                    to={item.href}
                    className="text-gray-300 hover:text-ogy-blue transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact et réseaux sociaux */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-ogy-blue" />
                <a 
                  href="mailto:contact.omf2026@gmail.com"
                  className="text-gray-300 hover:text-ogy-blue transition-colors duration-200"
                >
                  contact.omf2026@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-ogy-blue" />
                <a 
                  href="tel:0608696718"
                  className="text-gray-300 hover:text-ogy-blue transition-colors duration-200"
                >
                  06 08 69 67 18
                </a>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="text-sm font-semibold mb-3">Suivez-nous</h4>
              <div className="flex space-x-4">
                <a 
                  href="https://www.facebook.com/eric.gulino.9/" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-ogy-blue transition-colors duration-200"
                  aria-label="Facebook"
                >
                  <Facebook className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-600 mt-8 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2026 Eric Gulino - Ogy-Montoy-Flanville. Tous droits réservés.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link 
                to="/mentions-legales"
                className="text-gray-400 hover:text-ogy-blue transition-colors duration-200"
              >
                Mentions légales
              </Link>
              <Link 
                to="/contact"
                className="text-gray-400 hover:text-ogy-blue transition-colors duration-200"
              >
                Protection des données
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

