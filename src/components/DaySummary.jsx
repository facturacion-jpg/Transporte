import { toISODate, todayISO } from '../utils/datetime'

// Resumen del día compartido: Wilson ve todas las solicitudes y cada
// solicitante ve las suyas. Se excluyen las que no se pudieron completar,
// igual que en el panel de despacho.
export default function DaySummary({ items }) {
  const today = todayISO()
  const todayItems = items.filter((r) => toISODate(r.fecha) === today && r.estado !== 'incompleto')
  const count = (estado) => todayItems.filter((r) => r.estado === estado).length

  return (
    <div className="stats" aria-label="Resumen de hoy">
      <div className="stat"><b>{count('pendiente')}</b><span>Pendientes</span></div>
      <div className="stat"><b>{count('en_proceso')}</b><span>En proceso</span></div>
      <div className="stat"><b>{count('completo')}</b><span>Completos</span></div>
      <div className="stat"><b>{todayItems.length}</b><span>Total hoy</span></div>
    </div>
  )
}
