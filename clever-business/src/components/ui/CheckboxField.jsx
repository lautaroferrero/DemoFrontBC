import '../../styles/CheckboxField.css'

export default function CheckboxField({ label, checked }) {
  return (
    <label className="checkbox-field">
      <div className={`checkbox-field__box${checked ? ' checkbox-field__box--checked' : ''}`}>
        {checked && (
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </div>
      <span className="checkbox-field__label">{label}</span>
    </label>
  )
}
