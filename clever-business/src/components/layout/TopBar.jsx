import { useState } from 'react'
import '../../styles/TopBar.css'
import UserMenu from './UserMenu'

export default function TopBar({ onMenuClick }) {
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  return (
    <div className="topbar">
      <div className="topbar__left">
        <button className="topbar__hamburger" onClick={onMenuClick} aria-label="Abrir menú">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        <div className="topbar__logo-icon">
          <span className="topbar__logo-letter">B</span>
        </div>
        <span className="topbar__logo-text">
          clever <span>core</span>
        </span>
      </div>

      <div style={{ position: 'relative' }}>
        <button className="topbar__user-btn" onClick={() => setUserMenuOpen(v => !v)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
            <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
          </svg>
        </button>
        {userMenuOpen && <UserMenu onClose={() => setUserMenuOpen(false)} />}
      </div>
    </div>
  )
}
