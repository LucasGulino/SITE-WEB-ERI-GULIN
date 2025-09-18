import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import logo from '../assets/logo-omf-2026.png'

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  const navigation = [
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
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 sm:space-x-3">
            <img 
              src={logo} 
              alt="Ogy-Montoy-Flanville 2026" 
              className="h-12 sm:h-16 lg:h-20 w-auto"
            />
            <div className="hidden sm:block">
              <div className="text-lg sm:text-xl lg:text-2xl font-bold text-ogy-gray">
                OGY-MONTOY-FLANVILLE
              </div>
              <div className="text-sm sm:text-base lg:text-lg text-ogy-blue font-medium">
                Unie, Innovante, Solidaire
              </div>
            </div>
          </Link>

          {/* Navigation Desktop - Masqué sur mobile et tablette */}
          <nav className="hidden xl:flex space-x-1 2xl:space-x-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-2 2xl:px-4 py-2 rounded-lg text-xs 2xl:text-sm font-medium transition-colors duration-200 whitespace-nowrap ${
                  location.pathname === item.href
                    ? 'bg-ogy-blue text-white'
                    : 'text-ogy-gray hover:bg-gray-100 hover:text-ogy-blue'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Menu hamburger - Visible sur mobile et tablette */}
          <div className="xl:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-ogy-gray p-2"
              aria-label="Menu de navigation"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Menu Mobile/Tablette */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-gray-200 py-4 bg-white">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-3 rounded-lg text-sm font-medium transition-colors duration-200 text-center ${
                    location.pathname === item.href
                      ? 'bg-ogy-blue text-white'
                      : 'text-ogy-gray hover:bg-gray-100 hover:text-ogy-blue'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header

