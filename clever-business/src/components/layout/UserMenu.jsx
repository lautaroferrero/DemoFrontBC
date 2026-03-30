import '../../styles/UserMenu.css'

const menuItems = [
  {
    label: 'Cambiar contraseña',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0110 0v4" />
      </svg>
    ),
  },
  {
    label: 'Cambiar entorno de trabajo',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
      </svg>
    ),
  },
  {
    label: 'Cerrar Sesión',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
        <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
        <polyline points="16 17 21 12 16 7" />
        <line x1="21" y1="12" x2="9" y2="12" />
      </svg>
    ),
  },
]

export default function UserMenu({ onClose }) {
  return (
    <>
      <div className="user-menu__backdrop" onClick={onClose} />
      <div className="user-menu">
        <div className="user-menu__caret" />

        <div className="user-menu__header">
          <div className="user-menu__avatar">JP</div>
          <div>
            <div className="user-menu__name">Juan Pérez</div>
            <div className="user-menu__meta">Entidad: CleverApp</div>
            <div className="user-menu__meta">Perfil: Administrador</div>
          </div>
        </div>

        <div className="user-menu__divider" />

        {menuItems.map(({ label, icon }) => (
          <div key={label} className="user-menu__item" onClick={onClose}>
            {icon}
            {label}
          </div>
        ))}
      </div>
    </>
  )
}
