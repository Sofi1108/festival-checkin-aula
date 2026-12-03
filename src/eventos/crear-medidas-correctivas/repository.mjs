import { MODELO_MEDIDAS_CORRECTIVAS } from "../models/incidencia-programa";

export async function crearMedidaCorrectivaRepository(medida) {
  await MODELO_MEDIDAS_CORRECTIVAS.build(EntityRepository).put(medida, {condition: {attr: 'incidenciaId', exists: false}});
}