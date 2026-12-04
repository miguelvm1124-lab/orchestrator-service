const orchestratorService = require('../services/orchestrator.service');

// Comprobar que el orquestador está encendido
function health(req, res) {
    res.status(200).json({
        status: 'ok',
        service: 'orchestrator-service'
    });
}

// Ejecutar el flujo: adquisición -> predicción
async function createExecution(req, res) {
    try {
        const execution = await orchestratorService.runExecution();

        // Respuesta según el contrato
        res.status(200).json(execution);

    } catch (error) {
        console.error(error);

        // Error recibido de Acquire o Predict
        if (error.code === 'BAD_GATEWAY') {
            return res.status(502).json({
                message: error.message
            });
        }

        res.status(500).json({
            message: 'Internal server error'
        });
    }
}

module.exports = {
    health,
    createExecution
};