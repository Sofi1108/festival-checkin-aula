import { crearMedidaCorrectivaRepository } from "./repository.mjs";

export async function crearMedidaCorrectivaService(medidaId, nombre, categoria){
    const medidaId = Date.now;
    const medida = { medidaId, nombre, categoria };
    await crearMedidaCorrectivaRepository(medida);
    return medida;
}