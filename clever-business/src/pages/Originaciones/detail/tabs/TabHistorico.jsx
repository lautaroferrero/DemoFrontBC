import { useState } from 'react'
import '../../../../styles/TabHistorico.css'
import DocBadge from '../../../../components/ui/DocBadge'
import ModalCambiarEstado from '../ModalCambiarEstado'

const historial = [
  { id: 1, fechaCarga: '10/07/25 11:03', estadoDesde: 'Aceptación TyC',            colorDesde: 'green',  fechaVal: '10/07/25 11:03', estadoHasta: 'Pendiente validación email', colorHasta: 'orange', cambio: 'Automática' },
  { id: 2, fechaCarga: '11/07/25 14:45', estadoDesde: 'Pendiente validación email', colorDesde: 'orange', fechaVal: '11/07/25 14:45', estadoHasta: 'Contraseña creada',          colorHasta: 'green',  cambio: 'Automática' },
  { id: 3, fechaCarga: '11/07/25 14:45', estadoDesde: 'Contraseña creada',          colorDesde: 'green',  fechaVal: '11/07/25 14:45', estadoHasta: 'Identidad validada parcial', colorHasta: 'orange', cambio: 'Automática' },
  { id: 4, fechaCarga: '11/07/25 14:45', estadoDesde: 'Identidad validada parcial', colorDesde: 'orange', fechaVal: '11/07/25 14:45', estadoHasta: 'Error biometría',            colorHasta: 'red',    cambio: 'Automática' },
  { id: 5, fechaCarga: '11/07/25 14:45', estadoDesde: 'Error biometría',            colorDesde: 'red',    fechaVal: '11/07/25 14:45', estadoHasta: 'Identidad validada',         colorHasta: 'green',  cambio: 'Manual' },
]

export default function TabHistorico({ row }) {
  const [modalRow, setModalRow] = useState(null)

  return (
    <div>
      <div className="table-scroll">
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #E8E8E8', background: '#FAFEFE' }}>
              <th className="tab-historico__th">Fecha Carga</th>
              <th className="tab-historico__th">Estado desde</th>
              <th className="tab-historico__th">Fecha Validación</th>
              <th className="tab-historico__th">Estado hasta</th>
              <th className="tab-historico__th">Cambio de estado</th>
              <th className="tab-historico__th" style={{ width: 44 }}></th>
            </tr>
          </thead>
          <tbody>
            {historial.map(h => (
              <tr key={h.id} className="tab-historico__tr">
                <td className="tab-historico__td tab-historico__td--dim">{h.fechaCarga}</td>
                <td className="tab-historico__td"><DocBadge label={h.estadoDesde} color={h.colorDesde} /></td>
                <td className="tab-historico__td tab-historico__td--dim">{h.fechaVal}</td>
                <td className="tab-historico__td"><DocBadge label={h.estadoHasta} color={h.colorHasta} /></td>
                <td className="tab-historico__td">{h.cambio}</td>
                <td className="tab-historico__td" style={{ textAlign: 'center' }}>
                  <button className="tab-historico__action-btn" onClick={() => setModalRow(h)}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
                      <path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4" />
                      <polyline points="10 17 15 12 10 7" />
                      <line x1="15" y1="12" x2="3" y2="12" />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalRow && (
        <ModalCambiarEstado
          row={row}
          estadoActual={modalRow.estadoHasta}
          onClose={() => setModalRow(null)}
        />
      )}
    </div>
  )
}
