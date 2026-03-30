import { useState } from 'react'
import '../../../styles/ModalCambiarEstado.css'
import ModalConfirmar from '../../../components/modals/ModalConfirmar'

const OPCIONES_ESTADO = [
  'Identidad validada',
  'Error biometría',
  'Aceptación TyC',
  'Pendiente validación email',
  'Contraseña creada',
  'Identidad validada parcial',
]

export default function ModalCambiarEstado({ row, estadoActual, onClose }) {
  const [estadoNuevo, setEstadoNuevo] = useState('Identidad validada')
  const [observaciones, setObservaciones] = useState('Esto es una observación....')
  const [confirmando, setConfirmando] = useState(false)

  return (
    <>
      <div className="modal-estado__backdrop" onClick={onClose} />
      <div className="modal-estado">
        {/* Header */}
        <div className="modal-estado__header">
          <span className="modal-estado__title">{row.idNum} – [ Razón social ]</span>
          <button className="close-btn" onClick={onClose}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="modal-estado__body">
          <div className="modal-estado__subtitle">Cambiar estado</div>

          {/* Estado actual */}
          <div className="modal-estado__field modal-estado__field--readonly">
            <div className="modal-estado__field-label">Estado actual</div>
            <div className="modal-estado__field-value">{estadoActual}</div>
            <svg className="modal-estado__field-chevron" width="12" height="12"
              viewBox="0 0 24 24" fill="none" stroke="#BBB" strokeWidth="2.5">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>

          {/* Estado nuevo */}
          <div className="modal-estado__field">
            <div className="modal-estado__field-label">Estado nuevo</div>
            <select
              className="modal-estado__select"
              value={estadoNuevo}
              onChange={e => setEstadoNuevo(e.target.value)}
            >
              {OPCIONES_ESTADO.map(op => <option key={op} value={op}>{op}</option>)}
            </select>
            <svg className="modal-estado__field-chevron" width="12" height="12"
              viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2.5">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>

          {/* Observaciones */}
          <div className="modal-estado__textarea-wrap">
            <div className="modal-estado__textarea-label">Observaciones</div>
            <textarea
              className="modal-estado__textarea"
              value={observaciones}
              onChange={e => setObservaciones(e.target.value)}
              rows={3}
            />
          </div>
        </div>

        <div className="modal-estado__footer">
          <button className="modal-estado__save-btn" onClick={() => setConfirmando(true)}>
            Guardar
          </button>
        </div>
      </div>

      {confirmando && (
        <ModalConfirmar
          onCancel={() => setConfirmando(false)}
          onConfirm={() => { setConfirmando(false); onClose() }}
        />
      )}
    </>
  )
}
