import '../../styles/DocBadge.css'

export default function DocBadge({ label, color }) {
  return (
    <span className={`doc-badge doc-badge--${color || 'green'}`}>
      <span className="doc-badge__dot" />
      {label}
    </span>
  )
}
