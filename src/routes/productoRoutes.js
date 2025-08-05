// vetpharma-api/src/routes/productoRoutes.js

const express = require('express');
const router = express.Router();
const productoController = require('../controllers/productoController');

router.get('/', productoController.getAllProducts);
router.post('/', productoController.createProduct);

module.exports = router;