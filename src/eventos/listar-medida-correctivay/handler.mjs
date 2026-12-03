export async function handler(){
    const medidas = await listarMedidasCorrectivas();
    return{
        statusCode: 200, body: JSON.stringify(medidas)
    }
}