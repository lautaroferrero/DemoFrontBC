import '../../styles/ModalConfirmar.css'

export default function ModalConfirmar({ onCancel, onConfirm }) {
  return (
    <>
      <div className="modal-confirmar__backdrop" onClick={onCancel} />
      <div className="modal-confirmar">
        <div className="modal-confirmar__icon">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
            <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
              fill="#FFF3E0" stroke="#FF9800" strokeWidth="1.5" />
            <line x1="12" y1="9" x2="12" y2="13" stroke="#FF9800" strokeWidth="2" strokeLinecap="round" />
            <circle cx="12" cy="17" r="1" fill="#FF9800" />
          </svg>
        </div>

        <div className="modal-confirmar__title">¿Confirmar cambio de estado?</div>
        <div className="modal-confirmar__desc">Esta acción modificará el estado seleccionado.</div>

        <div className="modal-confirmar__actions">
          <button className="modal-confirmar__btn modal-confirmar__btn--cancel" onClick={onCancel}>
            Cancelar
          </button>
          <button className="modal-confirmar__btn modal-confirmar__btn--confirm" onClick={onConfirm}>
            Confirmar
          </button>
        </div>
      </div>
    </>
  )
}
