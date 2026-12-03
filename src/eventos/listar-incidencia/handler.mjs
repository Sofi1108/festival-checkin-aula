export async function handler(){
    const incidencias = await listarIncidenciasService();
    return{
        statusCode: 200, body: JSON.stringify(incidencias)
    }
}