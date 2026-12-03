import { EntityRepository } from "dynamodb-toolbox";
import { MODELO_PROGRAMAS } from "../models/incidencia-programa";

export async function listarProgramaRepository(programa) {
  const { Items = [] } = await
  MODELO_PROGRAMAS.build(EntityRepository).scan({ consistent: true });
    return Items;
}