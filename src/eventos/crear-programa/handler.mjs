import { crearProgramaRepository } from "./repository.mjs";
import { crearProgramaService } from "./service.mjs";

export async function handler(event){
    const { nombre, duracionMinutos, estudio } = parse(event.body);
    const programa = await crearProgramaService(nombre , duracionMinutos, estudio);
    return { 
        statusCode: 201, body: JSON.stringify(programa)
    }
}