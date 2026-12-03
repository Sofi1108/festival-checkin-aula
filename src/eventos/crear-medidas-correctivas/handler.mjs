import { crearIncidenciaRepository } from "./repository.mjs";
import { crearincidenciaService } from "./service.mjs";

export async function handler(event){
    const { medidaId, nombre, categoria } = parse(event.body);
    const medida = await crearIncideniaService(medidaId, nombre, categoria);
    return { 
        statusCode: 201, body: JSON.stringify(medida)
    }
}