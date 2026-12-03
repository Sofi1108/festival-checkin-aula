export async function handler(){
    const programas = await listarProgramasService();
    return{
        statusCode: 200, body: JSON.stringify(programas)
    }
}