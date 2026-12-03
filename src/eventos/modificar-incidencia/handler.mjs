import { crearIncidenciaRepository } from "./repository.mjs";
import { crearincidenciaService } from "./service.mjs";

export async function handler(event){
    const incidenciaId = Number(event.pathParameter.incidenciaId);
    const { prioridad } = JSON.parse(event.body);
    const resultado = await modificarPrioridadService(incidenciaId, prioridad);
    return { statusCode: 200, body: JSON.stringify(resultado)}
    }