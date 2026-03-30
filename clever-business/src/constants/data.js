export const allRows = [
  { id: 1,  usuario: 'paulahudson@gmail.com',       nombre: 'Hudson empresa',  fecha: '10/07/25 17:45', estado: 'Apoderado v...',   estadoColor: 'amber', idNum: '30444', tipo: 'PJ' },
  { id: 2,  usuario: 'mary@gmail.com',               nombre: 'María González',  fecha: '11/07/25 14:45', estado: 'Error biometría',  estadoColor: 'red',   idNum: '0001',  tipo: 'PF' },
  { id: 3,  usuario: 'maria.lopez@gmail.com',        nombre: 'María González',  fecha: '11/07/25 14:45', estado: 'Datos Titular',    estadoColor: 'orange',idNum: '0001',  tipo: 'PF' },
  { id: 4,  usuario: 'carlagonzalez01@gmail.c...',   nombre: 'Metal SA',        fecha: '10/07/25 11:03', estado: 'Validación Do...', estadoColor: 'green', idNum: '0013',  tipo: 'PJ' },
  { id: 5,  usuario: 'rodrigo.mendez@gmail.c...',    nombre: 'Rodrigo Mendez',  fecha: '10/07/25 18:44', estado: 'Validación Do...', estadoColor: 'green', idNum: '0004',  tipo: 'PF' },
  { id: 6,  usuario: 'charoolguin@gmail.com',        nombre: 'Carolina Olguín', fecha: '9/07/25 13:45',  estado: 'Validación Do...', estadoColor: 'green', idNum: '0006',  tipo: 'PF' },
  { id: 7,  usuario: 'maria.lopez@gmail.com',        nombre: 'María López',     fecha: '9/07/25 19:45',  estado: 'Validación Do...', estadoColor: 'green', idNum: '0021',  tipo: 'PF' },
  { id: 8,  usuario: 'sergio.naimo@gmail.com',       nombre: 'BeClever',        fecha: '9/07/25 14:45',  estado: 'Documentos',       estadoColor: 'amber', idNum: '0008',  tipo: 'PJ' },
  { id: 9,  usuario: 'jose.perez@gmail.com',         nombre: 'José Pérez',      fecha: '8/07/25 10:00',  estado: 'Validación Do...', estadoColor: 'green', idNum: '0009',  tipo: 'PF' },
  { id: 10, usuario: 'ana.garcia@gmail.com',         nombre: 'Empresa XYZ',     fecha: '8/07/25 09:30',  estado: 'Apoderado v...',   estadoColor: 'amber', idNum: '0010',  tipo: 'PJ' },
  { id: 11, usuario: 'luis.torres@gmail.com',        nombre: 'Luis Torres',     fecha: '7/07/25 15:20',  estado: 'Datos Titular',    estadoColor: 'orange',idNum: '0011',  tipo: 'PF' },
  { id: 12, usuario: 'sofia.martin@gmail.com',       nombre: 'Martín SA',       fecha: '7/07/25 11:00',  estado: 'Documentos',       estadoColor: 'amber', idNum: '0012',  tipo: 'PJ' },
  { id: 13, usuario: 'pablo.ruiz@gmail.com',         nombre: 'Pablo Ruiz',      fecha: '6/07/25 08:45',  estado: 'Error biometría',  estadoColor: 'red',   idNum: '0013',  tipo: 'PF' },
]

export const badgeColors = {
  amber:  { bg: '#FFF3E0', color: '#BF360C', dot: '#FF9800' },
  red:    { bg: '#FFEBEE', color: '#C62828', dot: '#F44336' },
  orange: { bg: '#FFF8E1', color: '#E65100', dot: '#FF9800' },
  green:  { bg: '#E8F5E9', color: '#2E7D32', dot: '#4CAF50' },
}

export const fullEstadoLabel = {
  'Apoderado v...':   'Apoderado validado parcial',
  'Error biometría':  'Error biometría',
  'Datos Titular':    'Datos Titular',
  'Validación Do...': 'Validación documentos',
  'Documentos':       'Documentos',
}

export const DETAIL_TABS = [
  'Cuenta',
  'Datos apoderado',
  'Datos empresa',
  'Documentos',
  'Histórico de estados',
]
