import { useState } from 'react'
import '../../../../../styles/TabDocumentos.css'
import '../../../../../styles/shared.css'
import DocBadge from '../../../../../components/ui/DocBadge'
import AgregarArchivoPanel from './AgregarArchivoPanel'
import ModalTyC from './ModalTyC'

const docObligatorios = [
  { id: 1, doc: 'Frente de DNI',  estado: 'Cargado',              estadoColor: 'blue',   fechaCarga: '11/07/25 14:45', fechaVal: '11/07/25 14:45', validacion: 'Manual' },
  { id: 2, doc: 'Dorso de DNI',   estado: 'Validación Rechazada', estadoColor: 'orange', fechaCarga: '11/07/25 14:45', fechaVal: '11/07/25 14:45', validacion: 'Automática' },
  { id: 3, doc: 'Foto de rostro', estado: 'Validación Aprobada',  estadoColor: 'green',  fechaCarga: '10/07/25 11:03', fechaVal: '10/07/25 11:03', validacion: 'Automática' },
]

const terminos = [
  { id: 1, doc: 'TyC Onboarding',                 estado: 'Aceptado y enviado', version: '1.1', fecha: '10/07/25 11:03' },
  { id: 2, doc: 'Política privacidad Onboarding', estado: 'Aceptado y enviado', version: '1.4', fecha: '10/07/25 11:03' },
  { id: 3, doc: 'Código de conducta Onboarding',  estado: 'Aceptado y enviado', version: '2.0', fecha: '10/07/25 11:03' },
]

function ActionBtn({ onClick }) {
  return (
    <button className="tab-docs__action-btn" onClick={onClick}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
        <path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4" />
        <polyline points="10 17 15 12 10 7" />
        <line x1="15" y1="12" x2="3" y2="12" />
      </svg>
    </button>
  )
}

export default function TabDocumentos() {
  const [archivoOpen, setArchivoOpen] = useState(null)
  const [tycOpen, setTycOpen] = useState(null)

  return (
    <div>
      {/* Documentación Obligatoria */}
      <div className="section-title">Documentación Obligatoria</div>
      <div className="table-scroll" style={{ marginBottom: 28 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #E8E8E8', background: '#FAFEFE' }}>
              <th className="tab-docs__th">Documentación</th>
              <th className="tab-docs__th">Estado</th>
              <th className="tab-docs__th">Fecha Carga</th>
              <th className="tab-docs__th">Fecha Validación</th>
              <th className="tab-docs__th">Validación</th>
              <th className="tab-docs__th" style={{ width: 40 }}></th>
            </tr>
          </thead>
          <tbody>
            {docObligatorios.map(d => (
              <tr key={d.id} className="tab-docs__tr">
                <td className="tab-docs__td">{d.doc}</td>
                <td className="tab-docs__td"><DocBadge label={d.estado} color={d.estadoColor} /></td>
                <td className="tab-docs__td tab-docs__td--dim">{d.fechaCarga}</td>
                <td className="tab-docs__td tab-docs__td--dim">{d.fechaVal}</td>
                <td className="tab-docs__td">{d.validacion}</td>
                <td className="tab-docs__td tab-docs__td--center">
                  <ActionBtn onClick={() => setArchivoOpen(d.id)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Términos y Condiciones */}
      <div className="section-title">Términos y Condiciones</div>
      <div className="table-scroll">
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #E8E8E8', background: '#FAFEFE' }}>
              <th className="tab-docs__th">Documentación</th>
              <th className="tab-docs__th">Estado</th>
              <th className="tab-docs__th">Versión</th>
              <th className="tab-docs__th">Fecha Aceptación</th>
              <th className="tab-docs__th" style={{ width: 40 }}></th>
            </tr>
          </thead>
          <tbody>
            {terminos.map(t => (
              <tr key={t.id} className="tab-docs__tr">
                <td className="tab-docs__td">{t.doc}</td>
                <td className="tab-docs__td"><DocBadge label={t.estado} color="green" /></td>
                <td className="tab-docs__td">{t.version}</td>
                <td className="tab-docs__td tab-docs__td--dim">{t.fecha}</td>
                <td className="tab-docs__td tab-docs__td--center">
                  <ActionBtn onClick={() => setTycOpen(t.id)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {archivoOpen !== null && <AgregarArchivoPanel onClose={() => setArchivoOpen(null)} />}
      {tycOpen !== null && <ModalTyC onClose={() => setTycOpen(null)} />}
    </div>
  )
}
