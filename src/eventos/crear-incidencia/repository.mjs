import { MODELO_INCIDENCIAS } from "../models/incidencia-programa";

export async function crearIncidenciaRepository(incidencia) {
  await MODELO_INCIDENCIAS.build(EntityRepository).put(incidencia, {condition: {attr: 'incidenciaId', exists: false}});
}