const express = require('express');
const controller = require('../controllers/orchestrator.controller');

const router = express.Router();

// Estado del servicio
router.get('/health', controller.health);

// Ejecutar el flujo completo
router.post('/executions', controller.createExecution);

module.exports = router;