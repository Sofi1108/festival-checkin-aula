import { EntityRepository } from "dynamodb-toolbox";
import { MODELO_PROGRAMAS } from "../models/incidencia-programa";

export async function buscarProgramasRepository(programaId) {
  const { Item = [] } = await
  MODELO_PROGRAMAS.build(EntityRepository).get({programaId}, { consistent: true });
    return Item ?? null;
}

export async function consultarProgramasRepository(programaId, minimo) {
  const { Items = [] } = await
  MODELO_PROGRAMAS.build(EntityRepository).query({ index: 'PorPrograma', partition: emisoraId},
    { filters : {Incidencia: { attr: 'prioridad', gtw: minimo}}}
  );
    return Items;
}