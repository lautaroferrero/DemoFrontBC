import '../../../../styles/shared.css'
import Field from '../../../../components/ui/Field'
import CheckboxField from '../../../../components/ui/CheckboxField'

export default function TabDatosEmpresa() {
  return (
    <div className="fields-grid">
      <Field label="Razón social" value="Nombre Razón social" />
      <Field label="Documento fiscal" value="00-99999999-0" />
      <Field label="Fecha inscripción sociedad" value="10/06/1990" />
      <Field label="Teléfono" value="2365412345" />
      <Field label="País" value="Argentina" dropdown />
      <Field label="Provincia/Estado" value="San Luis" dropdown />
      <Field label="Localidad/Municipio" value="Juan Martín de Pueyrredón" dropdown />
      <Field label="Código postal" value="5700" />
      <Field label="Calle" value="Rivadavia" dropdown />
      <Field label="Barrio/Parroquia" value="-" dropdown />
      <Field label="Número" value="000" />
      <Field label="Piso" value="2" />
      <Field label="Departamento" value="A" />
      <div className="fields-grid__full-row" style={{ display: 'flex', gap: 28, alignItems: 'center', paddingTop: 4 }}>
        <CheckboxField label="Sujeto Obligado" checked={false} />
      </div>
    </div>
  )
}
