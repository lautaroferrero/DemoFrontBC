import '../../styles/Field.css'

export default function Field({ label, value, dropdown = false, check = false, span = 1 }) {
  return (
    <div className={`field-box field-box--span-${span}`}>
      <div className="field-box__inner">
        <div className="field-box__text">
          <div className="field-box__label">{label}</div>
          <div className={`field-box__value${!value || value === '-' ? ' field-box__value--empty' : ''}`}>
            {value || '-'}
          </div>
        </div>

        {dropdown && (
          <svg className="field-box__chevron" width="12" height="12" viewBox="0 0 24 24"
            fill="none" stroke="#BBB" strokeWidth="2.5">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        )}

        {check && (
          <svg className="field-box__check" width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" fill="#E8F5E9" stroke="#4CAF50" strokeWidth="1.5" />
            <polyline points="7 12 10.5 15.5 17 9" stroke="#4CAF50" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
    </div>
  )
}
