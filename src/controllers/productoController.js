// vetpharma-api/src/controllers/productoController.js

const { query } = require('../db');

// Obtener todos los productos
exports.getAllProducts = async (req, res) => {
    try {
        const result = await query('SELECT * FROM Productos');
        res.status(200).json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Crear un nuevo producto
exports.createProduct = async (req, res) => {
    const { nombre, precio_unitario, categoria_id } = req.body;
    try {
        const result = await query(
            'INSERT INTO Productos(Nombre, Precio_Unitario, Categoria_ID) VALUES($1, $2, $3) RETURNING *',
            [nombre, precio_unitario, categoria_id]
        );
        res.status(201).json({
            message: 'Producto creado exitosamente',
            product: result.rows[0],
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};