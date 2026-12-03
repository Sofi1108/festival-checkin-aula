import { EntityRepository } from "dynamodb-toolbox";
import { MODELO_MEDIDAS } from "../models/incidencia-programa";

export async function listarIncidenciasRepository(medidas) {
  const { Items = [] } = await
  MODELO_MEDIDAS.build(EntityRepository).scan({ consistent: true });
    return Items;
}