import '../../../../styles/shared.css'
import { TEAL } from '../../../../constants/colors'
import Field from '../../../../components/ui/Field'

export default function TabCuenta({ row }) {
  return (
    <div>
      <div className="fields-grid" style={{ marginBottom: 24 }}>
        <Field label="Tipo" value={row.tipo === 'PJ' ? 'Persona Jurídica' : 'Persona Física'} />
        <Field label="ID cuenta en Core:" value="-" />
        <Field label="CVU" value="-" />
      </div>

      <div style={{ borderTop: '1px solid #F0F0F0', paddingTop: 18 }}>
        <div className="section-title">Validaciones</div>
        <div className="fields-grid">
          <Field label="Email" value={row.usuario} check />
          <Field label="Teléfono" value="2365412345" check />
          <Field label="Contraseña" value="Creada" check />
          <Field label="Biometría" value="Validada" check />
        </div>
      </div>
    </div>
  )
}
