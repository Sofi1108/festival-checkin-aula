import { crearIncidenciaRepository } from "./repository.mjs";
import { crearincidenciaService } from "./service.mjs";

export async function handler(event){
    const { programaId, descripcion, prioridad, ubicacion } = parse(event.body);
    const incidencia = await crearIncideniaService(programaId, descripcion, prioridad, ubicacion);
    return { 
        statusCode: 201, body: JSON.stringify(incidencia)
    }
}