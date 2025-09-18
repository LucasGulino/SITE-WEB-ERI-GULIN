import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import './App.css'

// Import des composants
import Header from './components/Header'
import Footer from './components/Footer'

// Import des pages
import Accueil from './pages/Accueil'
import Programme from './pages/Programme'
import Quartiers from './pages/Quartiers'
import Candidats from './pages/Candidats'
import EricGulino from './pages/EricGulino'
import Bilan from './pages/Bilan'
import Documents from './pages/Documents'
import Agenda from './pages/Agenda'
import Participer from './pages/Participer'
import Contact from './pages/Contact'
import MentionsLegales from './pages/MentionsLegales'

// Composant pour scroll vers le haut à chaque changement de page
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white">
        <Header 
          mobileMenuOpen={mobileMenuOpen} 
          setMobileMenuOpen={setMobileMenuOpen} 
        />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/programme" element={<Programme />} />
            <Route path="/quartiers" element={<Quartiers />} />
            <Route path="/quartiers/:quartier" element={<Quartiers />} />
            <Route path="/candidats" element={<Candidats />} />
            <Route path="/eric-gulino" element={<EricGulino />} />
            <Route path="/bilan" element={<Bilan />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/agenda" element={<Agenda />} />
            <Route path="/participer" element={<Participer />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/mentions-legales" element={<MentionsLegales />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  )
}

export default App

