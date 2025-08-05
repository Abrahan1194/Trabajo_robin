// vetpharma-api/src/routes/clienteRoutes.js

const express = require('express');
const router = express.Router();
const clienteController = require('../controllers/clienteController');

router.get('/', clienteController.getAllClients);
router.get('/:id', clienteController.getClientById);
router.post('/', clienteController.createClient);
router.put('/:id', clienteController.updateClient);
router.delete('/:id', clienteController.deleteClient);

module.exports = router;