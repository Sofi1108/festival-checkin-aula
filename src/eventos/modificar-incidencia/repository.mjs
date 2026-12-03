import { EntityRepository } from "dynamodb-toolbox";
import { MODELO_INCIDENCIAS } from "../models/evento.model.mjs";

export async function modificarPrioridadRepository(incidenciaId, prioridad) {
  const { Attributes } = await MODELO_INCIDENCIAS.build(EntityRepository).update({incidenciaId, prioridad},
    {condition: { attr: 'incidenciaId', exists: true}}
  );
  return Attributes;
}