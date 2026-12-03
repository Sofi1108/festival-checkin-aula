import { crearProgramaRepository } from "./repository.mjs";

export async function crearProgramaService(nombre, duracionMinutos, estudio){
    const programaId = Date.now;
    const programa = { programaId, nombre, duracionMinutos, estudio };
    await crearProgramaRepository(programa);
    return programa;
}