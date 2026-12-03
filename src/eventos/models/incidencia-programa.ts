import { Table, Entity, item, number, string } from "dynamodb-toolbox";

import { db, TABLA_MEDIDAS_CORRECTIVAS } from '../../datos/dynamo.mjs'

export const TABLA_PROGRAMAS = new Table({
    name: process.env.TABLA_PROGRAMAS, documentClient: db,
    partitionKey: { name: 'PROGRAMAS_ID' }
});

export const TABLA_INCIDENCIAS = new Table({
    name: process.env.TABLA_INCIDENCIAS, documentClient: db,
    partitionKey: { name: 'INCIDENCIA_ID' },
    indexes: {
        PorPrograma: {
            type: 'global',
            partitionKey: { name: 'INCIDENCIA_ID' , type: 'number'}
        }
    }
});

export const TABLA_MEDIDA_CORRECTIVA = new Table({
    name: process.env.TABLA_MEDIDA_CORRECTIVA, documentClient: db,
    partitionKey: { name: 'MEDIDA_ID' }
});

export const TABLA_INCIDENCIAS_MEDIDA = new Table({
    name: process.env.TABLA_INCIDENCIAS_MEDIDA, documentClient: db,
    partitionKey: { name: 'INCIDENCIA_ID' },
    indexes: {
        PorIncidencia: {
            type: 'global',
            partitionKey: { name: 'INCIDENCIA_ID' , type: 'number'}
        }
    }
});

export const MODELO_PROGRAMAS = new Entity({
    name: 'Programa', table: TABLA_PROGRAMAS, 
    entityAttribute: false, timestamps: false,
    schema: item({
        programaId: number().key().savedAs('PROGRAMA_ID'),
        nombre: string().savedAs('NOMBRE'),
        duracionMinutos: number().savedAs('DURACION_MINUTOS'),
        estudio: string().savedAs('ESTUDIO')
    })
})


export const MODELO_MEDIDAS = new Entity({
   name: 'Medidas', table: TABLA_MEDIDAS_CORRECTIVAS,
       entityAttribute: false, timestamps: false,
    schema: item({
        medidaId: number().key().savedAs('MEDIDA_ID'),
        nombre: string().savedAs('NOMBRE'),
        categoria: string().savedAs('CATEGORIA')
    })
})

export const MODELO_INCIDENCIAS_MEDIDA = new Entity({
   name: 'Incidencias', table: TABLA_INCIDENCIAS_MEDIDA,
       entityAttribute: false, timestamps: false,
    schema: item({
        incidenciaId: number().key().savedAs('INCIDENCIA_ID'),
        medidaId: number().key().savedAs('MEDIDA_ID'),
        estado: string().savedAs('ESTADO'),
        observacion: string().savedAs('OBSERVACION')
    })
})