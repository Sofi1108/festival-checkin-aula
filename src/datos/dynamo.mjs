import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';

export const db = DynamoDBDocumentClient.from(new DynamoDBClient({}), {
  marshallOptions: { removeUndefinedValues: true }
});
export const TABLA_EVENTOS_FCI = process.env.FCI_TABLA_EVENTOS;
export const TABLA_INSCRIPCIONES_FCI = process.env.FCI_TABLA_INSCRIPCIONES;
export const TABLA_USUARIOS_FCI = process.env.FCI_TABLA_USUARIOS;

export const TABLA_PROGRAMAS = process.env.PROGRAMAS;
export const TABLA_INCIDENCIAS = process.env.INCIDENCIAS;
export const TABLA_MEDIDAS_CORRECTIVAS = process.env.MEDIDAS_CORRECTIVAS;
export const TABLA_INCIDENCIA_MEDIDA = process.env.INCIDENCIA_MEDIDA;