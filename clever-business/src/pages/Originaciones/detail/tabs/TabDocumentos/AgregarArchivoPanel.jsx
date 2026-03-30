import '../../../../../styles/AgregarArchivoPanel.css'
import { TEAL } from '../../../../../constants/colors'

export default function AgregarArchivoPanel({ onClose }) {
  return (
    <>
      <div className="archivo-panel__backdrop" onClick={onClose} />
      <div className="archivo-panel">
        <div className="archivo-panel__header">
          <span className="archivo-panel__title">Agregar Archivo</span>
          <button className="close-btn" onClick={onClose}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="archivo-panel__body">
          <div className="archivo-panel__doc-label">*Documento solicitado*</div>

          <div className="archivo-panel__preview">
            <div className="archivo-panel__preview-img">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={TEAL} strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" fill={TEAL} stroke="none" />
                <polyline points="21 15 16 10 5 21" stroke={TEAL} strokeWidth="1.5" />
              </svg>
            </div>
            <span className="archivo-panel__preview-name">Ejemplo.jpg</span>
            <div className="archivo-panel__preview-actions">
              <button className="archivo-panel__preview-icon-btn">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </button>
              <button className="archivo-panel__preview-icon-btn">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                  <path d="M10 11v6" /><path d="M14 11v6" />
                </svg>
              </button>
            </div>
            <button className="archivo-panel__delete-btn">Eliminar</button>
          </div>

          <button className="archivo-panel__select-btn">Seleccionar archivo</button>

          <div style={{ marginTop: 20 }}>
            <div className="archivo-panel__obs-label">Observaciones</div>
            <div className="archivo-panel__obs-text">Esto es una observación.</div>
          </div>
        </div>

        <div className="archivo-panel__footer">
          <button className="archivo-panel__save-btn">Guardar</button>
        </div>
      </div>
    </>
  )
}
