// vetpharma-api/src/controllers/clienteController.js

const { query } = require('../db');

// Obtener todos los clientes
exports.getAllClients = async (req, res) => {
    try {
        const result = await query('SELECT * FROM Clientes');
        res.status(200).json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Obtener un cliente por ID
exports.getClientById = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await query('SELECT * FROM Clientes WHERE ClienteID = $1', [id]);
        if (result.rows.length > 0) {
            res.status(200).json(result.rows[0]);
        } else {
            res.status(404).json({ message: 'Cliente no encontrado.' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Crear un nuevo cliente
exports.createClient = async (req, res) => {
    const { nombre, email, telefono } = req.body;
    try {
        const result = await query(
            'INSERT INTO Clientes(Nombre, Email, Telefono) VALUES($1, $2, $3) RETURNING *',
            [nombre, email, telefono]
        );
        res.status(201).json({
            message: 'Cliente creado exitosamente',
            client: result.rows[0],
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Actualizar un cliente
exports.updateClient = async (req, res) => {
    const { id } = req.params;
    const { nombre, email, telefono } = req.body;
    try {
        const result = await query(
            'UPDATE Clientes SET Nombre = $1, Email = $2, Telefono = $3 WHERE ClienteID = $4 RETURNING *',
            [nombre, email, telefono, id]
        );
        if (result.rows.length > 0) {
            res.status(200).json({
                message: 'Cliente actualizado exitosamente',
                client: result.rows[0],
            });
        } else {
            res.status(404).json({ message: 'Cliente no encontrado.' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Eliminar un cliente
exports.deleteClient = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await query('DELETE FROM Clientes WHERE ClienteID = $1 RETURNING *', [id]);
        if (result.rows.length > 0) {
            res.status(200).json({ message: 'Cliente eliminado exitosamente.' });
        } else {
            res.status(404).json({ message: 'Cliente no encontrado.' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};