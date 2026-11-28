import { crearPagina } from '@/components/shell/crearPagina'
import ConexionDropi from '@/components/ConexionDropi'
import { VistaBilletera, VistaTarjeta, VistaMeta } from '@/components/datos/Vistas'
import { datosBilletera, datosTarjeta, datosMeta, moduloTarjeta } from '@/lib/datos'
import { usuarioActual } from '@/lib/sesion'

export const metadata = { title: 'Mis cuentas · DropFlexAds Ops' }

const SIN_TARJETA = 'Conectaste Dropi sin el ID de la tarjeta. Para usar este módulo, vuelve a conectar Dropi escribiendo el ID de tu tarjeta.'

// Sin tarjeta configurada (es opcional) la pestaña de la tarjeta queda deshabilitada; si alguien entra por el enlace, ve el motivo en vez de datos vacíos.
async function vistaTarjeta() {
  const uid = await usuarioActual()
  const mod = await moduloTarjeta(uid)
  if (!mod.activo) return (<><ConexionDropi /><div className="card"><span className="chip idle">Módulo deshabilitado</span><h2 style={{ margin: '12px 0 6px', fontSize: 20 }}>Sin tarjeta de Dropi</h2><p className="muted" style={{ margin: 0 }}>{SIN_TARJETA} Tu billetera, tus pedidos y el gasto de Meta se siguen trayendo igual.</p></div></>)
  return (<><ConexionDropi /><VistaTarjeta d={await datosTarjeta(uid)} /></>)
}

// La conexión con Dropi se muestra en las dos pestañas de Dropi (es una sola conexión); debajo, los datos de cada una.
export default crearPagina('/cuentas', {
  '': async () => (<><ConexionDropi /><VistaBilletera d={await datosBilletera(await usuarioActual())} /></>),
  'dropi-tarjeta': vistaTarjeta,
  'meta-ads': async () => <VistaMeta d={await datosMeta(await usuarioActual())} />,
}, { guia: '/aprender/conexion' }, { // la guía de conexión ahora vive en Aprender (el enlace viejo sigue funcionando)
  apagadas: async () => ((await moduloTarjeta(await usuarioActual())).activo ? {} : { 'dropi-tarjeta': SIN_TARJETA }),
})
