import { MODELO_PROGRAMAS } from "../models/incidencia-programa";

export async function crearProgramaRepository(programa) {
  await MODELO_PROGRAMAS.build(EntityRepository).put(programa, {condition: {attr: 'programaId', exists: false}});
}