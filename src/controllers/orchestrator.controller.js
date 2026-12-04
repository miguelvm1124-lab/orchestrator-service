// Comprobar que el orquestador está encendido
function health(req, res) {
    res.status(200).json({
        status: 'ok',
        service: 'orchestrator-service'
    });
}

module.exports = {
    health
};