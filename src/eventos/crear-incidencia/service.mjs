import { crearIncidenciaRepository } from "./repository.mjs";

export async function crearIncidenciaService(programaId, descripcion, prioridad, ubicacion){
    const incidenciaId = Date.now;
    const incidencia = { incidenciaId ,programaId, descripcion, prioridad, ubicacion };
    await crearIncidenciaRepository(incidencia);
    return incidencia;
}