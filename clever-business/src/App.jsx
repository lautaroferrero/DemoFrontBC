import { useState, useEffect } from 'react'
import './styles/App.css'
import './styles/shared.css'
import TopBar from './components/layout/TopBar'
import Sidebar from './components/layout/Sidebar'
import OriginacionesPage from './pages/Originaciones/OriginacionesPage'

// Page registry: add new pages here as the project grows
const PAGES = {
  Originaciones: <OriginacionesPage />,
}

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeNav, setActiveNav] = useState('Originaciones')

  // Close sidebar on resize to desktop
  useEffect(() => {
    const handler = () => {
      if (window.innerWidth >= 768) setSidebarOpen(false)
    }
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  return (
    <div className="app">
      <TopBar onMenuClick={() => setSidebarOpen(v => !v)} />

      <div className="app__body">
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeNav={activeNav}
          onNavChange={setActiveNav}
        />

        <main className="app__main">
          {PAGES[activeNav] ?? (
            <p style={{ color: '#999', fontSize: 14 }}>Seleccioná una sección del menú.</p>
          )}
        </main>
      </div>
    </div>
  )
}
