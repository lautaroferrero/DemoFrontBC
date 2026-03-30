import { useState } from 'react'
import '../../styles/Sidebar.css'
import { TEAL } from '../../constants/colors'
import { navItems } from '../../constants/navItems'

export default function Sidebar({ isOpen, onClose, activeNav, onNavChange }) {
  const [expandedNav, setExpandedNav] = useState({})

  const handleNavClick = (label, hasChevron) => {
    onNavChange(label)
    if (hasChevron) setExpandedNav(v => ({ ...v, [label]: !v[label] }))
    onClose()
  }

  return (
    <>
      {isOpen && <div className="sidebar__backdrop" onClick={onClose} />}

      <div className={`sidebar${isOpen ? ' sidebar--open' : ''}`}>
        <div className="sidebar__logo">
          <div className="sidebar__logo-icon">
            <span>B</span>
          </div>
          <span className="sidebar__logo-text">
            clever <span>app</span>
          </span>
        </div>

        <nav className="sidebar__nav">
          {navItems.map(({ label, icon, hasChevron }) => {
            const isActive = activeNav === label
            const isExpanded = expandedNav[label]
            return (
              <div key={label}>
                <div
                  className={`sidebar__nav-item${isActive ? ' sidebar__nav-item--active' : ''}`}
                  onClick={() => handleNavClick(label, hasChevron)}
                >
                  <span className="sidebar__nav-icon"
                    style={{ color: isActive ? TEAL : '#888' }}>
                    {icon}
                  </span>
                  <span className="sidebar__nav-label">{label}</span>
                  {hasChevron && (
                    <svg
                      className={`sidebar__nav-chevron${isExpanded ? ' sidebar__nav-chevron--open' : ''}`}
                      width="12" height="12" viewBox="0 0 24 24"
                      fill="none" stroke="#AAA" strokeWidth="2.5"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  )}
                </div>

                {hasChevron && isExpanded && (
                  <div className="sidebar__submenu">
                    {['Submenu 1', 'Submenu 2'].map(sub => (
                      <div key={sub} className="sidebar__submenu-item">{sub}</div>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </nav>

        <div className="sidebar__footer">
          <div>Cleverbusiness</div>
          <div>Versión 1.0.2.0*</div>
          <div>© BeClever</div>
        </div>
      </div>
    </>
  )
}
