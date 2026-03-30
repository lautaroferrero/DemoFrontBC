import { useState, useEffect } from 'react'
import '../../styles/OriginacionesPage.css'
import '../../styles/shared.css'
import { allRows } from '../../constants/data'
import StatusBadge from '../../components/ui/StatusBadge'
import DetailPanel from './detail/DetailPanel'

export default function OriginacionesPage() {
  const [selectedRow, setSelectedRow] = useState(null)
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(6)
  const [search, setSearch] = useState('')

  const filtered = allRows.filter(r =>
    r.usuario.toLowerCase().includes(search.toLowerCase()) ||
    r.nombre.toLowerCase().includes(search.toLowerCase())
  )
  const total = filtered.length
  const pages = Math.ceil(total / rowsPerPage)
  const displayed = filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)

  useEffect(() => { setPage(0) }, [search, rowsPerPage])

  if (selectedRow) {
    return <DetailPanel row={selectedRow} onClose={() => setSelectedRow(null)} />
  }

  return (
    <div className="orig-page">
      {/* Title */}
      <div className="orig-page__header">
        <div className="orig-page__header-icon">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <circle cx="12" cy="12" r="10" />
            <polyline points="9 11 12 14 16 10" />
          </svg>
        </div>
        <h1 className="orig-page__title">Originaciones</h1>
      </div>

      {/* Toolbar */}
      <div className="orig-page__toolbar">
        <div className="orig-page__search">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#AAA" strokeWidth="2.5">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            className="orig-page__search-input"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar"
          />
        </div>

        <button className="icon-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
        </button>

        <button className="icon-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2">
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="8" y1="12" x2="16" y2="12" />
            <line x1="11" y1="18" x2="13" y2="18" />
          </svg>
        </button>
      </div>

      {/* Table */}
      <div className="table-scroll">
        <table className="orig-page__table">
          <thead>
            <tr>
              {['Usuario', 'Nombre / Razón social', 'Fecha alta', 'Estado', 'ID', 'Tipo', '', ''].map((col, i) => (
                <th key={i} className="orig-page__th">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {displayed.map(row => (
              <tr key={row.id} className="orig-page__tr">
                <td className="td">{row.usuario}</td>
                <td className="td">{row.nombre}</td>
                <td className="td td--dim">{row.fecha}</td>
                <td className="td"><StatusBadge label={row.estado} color={row.estadoColor} /></td>
                <td className="td">{row.idNum}</td>
                <td className="td">{row.tipo}</td>
                <td className="td td--action">
                  <button className="small-btn">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </button>
                </td>
                <td className="td td--action">
                  <button className="small-btn" onClick={() => setSelectedRow(row)} title="Ver detalle">
                    <svg width="4" height="16" viewBox="0 0 4 16" fill="#888">
                      <circle cx="2" cy="2" r="1.5" />
                      <circle cx="2" cy="8" r="1.5" />
                      <circle cx="2" cy="14" r="1.5" />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="orig-page__pagination">
        <div className="orig-page__rows-select">
          <span>Filas por página</span>
          <select
            className="orig-page__select"
            value={rowsPerPage}
            onChange={e => setRowsPerPage(Number(e.target.value))}
          >
            {[6, 10, 20].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>

        <span>{page * rowsPerPage + 1}–{Math.min((page + 1) * rowsPerPage, total)} de {total}</span>

        <div className="orig-page__pagination-btns">
          <button
            className="pagination-btn"
            onClick={() => setPage(p => Math.max(0, p - 1))}
            disabled={page === 0}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            className="pagination-btn"
            onClick={() => setPage(p => Math.min(pages - 1, p + 1))}
            disabled={page >= pages - 1}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
