import { misSolicitudes as solicitudesIniciales } from '../data/datos'
import { useAlmacenamiento } from './useAlmacenamiento'

export function useMisSolicitudes() {
  const [solicitudes, setSolicitudes] = useAlmacenamiento('misSolicitudes', solicitudesIniciales)

  const agregar = (datos) =>
    setSolicitudes((lista) => [{ id: Date.now(), fecha: 'Ahora', estado: 'Pendiente', ...datos }, ...lista])

  return { solicitudes, agregar }
}