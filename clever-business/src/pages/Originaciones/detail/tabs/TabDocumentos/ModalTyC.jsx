import '../../../../../styles/ModalTyC.css'
import DocBadge from '../../../../../components/ui/DocBadge'

export default function ModalTyC({ onClose }) {
  return (
    <>
      <div className="modal-tyc__backdrop" onClick={onClose} />
      <div className="modal-tyc">
        <div className="modal-tyc__header">
          <span className="modal-tyc__title">Términos y condiciones</span>
          <button className="close-btn" onClick={onClose}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="modal-tyc__body">
          <p>¡Bienvenido a Clever Business! Al utilizar nuestra aplicación, aceptas cumplir con los términos y condiciones que a continuación se detallan.</p>
          <p>1. <strong>Uso de la Aplicación</strong>: Esta aplicación está exclusivamente destinada a comercios que deseen aceptar pagos a través de Clever App.</p>
          <p>2. <strong>Responsabilidad</strong>: Como usuario, eres completamente responsable de la información que ingresas en la aplicación y de todas las transacciones que realices.</p>
          <p>3. <strong>Modificaciones</strong>: Nos reservamos el derecho de modificar estos términos y condiciones en cualquier momento.</p>
        </div>

        <div className="modal-tyc__footer">
          <div className="modal-tyc__meta">
            <div className="modal-tyc__meta-item">
              <div className="modal-tyc__meta-label">Fecha aceptación</div>
              <div className="modal-tyc__meta-value">11/07/25 - 14:55</div>
            </div>
            <div className="modal-tyc__meta-item">
              <div className="modal-tyc__meta-label">Versión</div>
              <div className="modal-tyc__meta-value">2.0</div>
            </div>
          </div>
          <div className="modal-tyc__status">
            <div className="modal-tyc__status-label">Estado</div>
            <DocBadge label="Aceptado y enviado" color="green" />
          </div>
          <button className="modal-tyc__download-btn">Descargar</button>
        </div>
      </div>
    </>
  )
}
