import '../../../../styles/shared.css'
import Field from '../../../../components/ui/Field'
import CheckboxField from '../../../../components/ui/CheckboxField'

export default function TabDatosApoderado() {
  return (
    <div className="fields-grid">
      <Field label="Nombre" value="Paula" />
      <Field label="Apellido" value="Gómez" />
      <Field label="Documento fiscal" value="00-99999999-0" />
      <Field label="Documento" value="99999999" />
      <Field label="Sexo" value="Femenino" dropdown />
      <Field label="Fecha de nacimiento" value="10/06/1990" />
      <Field label="Nacionalidad" value="Argentina" dropdown />
      <Field label="País" value="Argentina" dropdown />
      <Field label="Localidad/Municipio" value="Juan Martín de Pueyrredón" dropdown />
      <Field label="Ciudad/Partido" value="San Luis" dropdown />
      <Field label="Provincia/Estado" value="San Luis" dropdown />
      <Field label="Barrio/Parroquia" value="-" dropdown />
      <Field label="Calle" value="Rivadavia" dropdown />
      <Field label="Código postal" value="5700" />
      <Field label="Piso" value="2" />
      <Field label="Departamento" value="A" />
      <Field label="Número" value="000" />
      <Field label="Estado civil" value="Soltero" dropdown />
      <div className="fields-grid__full-row" style={{ display: 'flex', gap: 28, alignItems: 'center', paddingTop: 4 }}>
        <CheckboxField label="PEP" checked={true} />
        <CheckboxField label="Sujeto Obligado" checked={false} />
      </div>
    </div>
  )
}
