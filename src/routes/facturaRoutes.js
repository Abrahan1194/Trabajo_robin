// vetpharma-api/src/routes/facturaRoutes.js

const express = require('express');
const router = express.Router();
const facturaController = require('../controllers/facturaController');

router.get('/', facturaController.getAllFacturas);
router.get('/:id', facturaController.getFacturaById);
router.post('/', facturaController.createFactura);

module.exports = router;