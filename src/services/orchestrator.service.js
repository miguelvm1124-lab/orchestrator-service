const crypto = require('crypto');

// URLs de los otros microservicios (se leen del .env)
const ACQUISITION_URL = process.env.ACQUISITION_URL;
const PREDICTION_URL = process.env.PREDICTION_URL;

// Hacer un POST a otro microservicio y devolver su respuesta
async function postJson(url, body) {
    let response;
    try {
        response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
    } catch (err) {
        const error = new Error(`No se puede conectar con ${url}`);
        error.code = 'BAD_GATEWAY';
        throw error;
    }

    if (!response.ok) {
        const error = new Error(`${url} ha respondido ${response.status}`);
        error.code = 'BAD_GATEWAY';
        throw error;
    }

    return await response.json();
}

// Flujo completo: obtener datos nuevos y pedir la predicción
async function runExecution() {
    // Identificador para seguir la petición en los logs de los servicios
    const correlationId = crypto.randomUUID();
    console.log('Nueva ejecución:', correlationId);

    // 1. Pedir una muestra nueva al acquisition-service
    const sample = await postJson(ACQUISITION_URL, {});

    // 2. Pedir la predicción al prediction-service
    const result = await postJson(PREDICTION_URL, {
        features: sample.features,
        meta: {
            dataId: sample.dataId,
            source: 'orchestrator',
            correlationId: correlationId
        }
    });

    // 3. Devolver una respuesta compacta para el frontend
    return {
        dataId: sample.dataId,
        predictionId: result.predictionId,
        prediction: result.prediction,
        timestamp: result.timestamp
    };
}

module.exports = {
    runExecution
};