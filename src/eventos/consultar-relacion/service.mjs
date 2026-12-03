export async function consultarProgramaService(programaId, minimo){
    const programa = await buscarProgramaRepository(programaId);
    if(!programa) throw new Error ('Programa no encontrado');
    const incidencias = await consultarProgramasRepository(programasId, minimo);
    return{
        programa, incidencias
    }
}