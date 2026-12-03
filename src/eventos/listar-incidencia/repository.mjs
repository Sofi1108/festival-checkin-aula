import { EntityRepository } from "dynamodb-toolbox";
import { MODELO_INCIDENCIAS } from "../models/incidencia-programa";

export async function listarIncidenciasRepository(incidencias) {
  const { Items = [] } = await
  MODELO_INCIDENCIAS.build(EntityRepository).scan({ consistent: true });
    return Items;
}