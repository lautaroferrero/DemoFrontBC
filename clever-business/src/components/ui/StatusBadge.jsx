import '../../styles/StatusBadge.css'

export default function StatusBadge({ label, color }) {
  return (
    <span className={`status-badge status-badge--${color || 'amber'}`}>
      <span className="status-badge__dot" />
      {label}
    </span>
  )
}
