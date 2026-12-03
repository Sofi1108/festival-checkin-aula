import { consultarProgramaService } from "./service.mjs";

export async function handler(event){
    const programaId = Number(event.pathParamenters.programaId);
    const minimo = Number(event.queryStringParamenters?.minimo ?? 0);

    const resultado = await consultarProgramaService(programaId, minimo);
    return{
        statusCode: 200, body: JSON.stringify(resultado)
    };
}