import { crearIncidenciaRepository } from "./repository.mjs";

export async function modificarPrioridadService(incidenciaId, prioridad){
    return modificarPrioridadRepository(incidenciaId, prioridad);
}