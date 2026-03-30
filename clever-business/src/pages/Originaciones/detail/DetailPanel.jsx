import { useState } from 'react'
import '../../../styles/DetailPanel.css'
import { TEAL } from '../../../constants/colors'
import { fullEstadoLabel, DETAIL_TABS } from '../../../constants/data'
import StatusBadge from '../../../components/ui/StatusBadge'
import TabCuenta from './tabs/TabCuenta'
import TabDatosApoderado from './tabs/TabDatosApoderado'
import TabDatosEmpresa from './tabs/TabDatosEmpresa'
import TabDocumentos from './tabs/TabDocumentos'
import TabHistorico from './tabs/TabHistorico'

export default function DetailPanel({ row, onClose }) {
  const [activeTab, setActiveTab] = useState('Cuenta')
  const estadoFull = fullEstadoLabel[row.estado] || row.estado

  return (
    <div className="detail-panel">
      <div className="detail-panel__header">
        <div className="detail-panel__title-row">
          <div className="detail-panel__icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={TEAL} strokeWidth="2">
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
          </div>
          <div className="detail-panel__title-text">
            <span className="detail-panel__title">{row.idNum} – [ Razón social ]</span>
            <StatusBadge label={estadoFull} color={row.estadoColor} />
          </div>
          <button className="detail-panel__close" onClick={onClose}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="detail-panel__tabs">
          {DETAIL_TABS.map(tab => (
            <button
              key={tab}
              className={`detail-panel__tab${activeTab === tab ? ' detail-panel__tab--active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >{tab}</button>
          ))}
        </div>
      </div>

      <div className="detail-panel__content">
        {activeTab === 'Cuenta'               && <TabCuenta row={row} />}
        {activeTab === 'Datos apoderado'      && <TabDatosApoderado />}
        {activeTab === 'Datos empresa'        && <TabDatosEmpresa />}
        {activeTab === 'Documentos'           && <TabDocumentos />}
        {activeTab === 'Histórico de estados' && <TabHistorico row={row} />}
      </div>
    </div>
  )
}
