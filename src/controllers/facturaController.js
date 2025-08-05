// vetpharma-api/src/controllers/facturaController.js

const { query } = require('../db');

// Obtener todas las facturas (solo cabecera)
exports.getAllFacturas = async (req, res) => {
    try {
        const result = await query('SELECT * FROM Facturas');
        res.status(200).json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Obtener una factura con su detalle
exports.getFacturaById = async (req, res) => {
    const { id } = req.params;
    try {
        // Consulta para la cabecera de la factura
        const facturaQuery = await query('SELECT * FROM Facturas WHERE FacturaID = $1', [id]);
        if (facturaQuery.rows.length === 0) {
            return res.status(404).json({ message: 'Factura no encontrada.' });
        }

        // Consulta para los detalles de la factura
        const detalleQuery = await query('SELECT * FROM Detalle_Factura WHERE Factura_ID = $1', [id]);

        const factura = facturaQuery.rows[0];
        factura.detalle = detalleQuery.rows;

        res.status(200).json(factura);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Crear una nueva factura (esto requiere una transacción)
exports.createFactura = async (req, res) => {
    const client = await pool.connect();
    try {
        const { factura, detalle } = req.body;
        
        await client.query('BEGIN'); // Iniciar la transacción

        const facturaResult = await client.query(
            'INSERT INTO Facturas(FacturaID, Fecha, Cliente_ID, Metodo_Pago_ID, Estado_ID) VALUES($1, $2, $3, $4, $5) RETURNING *',
            [factura.facturaid, factura.fecha, factura.cliente_id, factura.metodo_pago_id, factura.estado_id]
        );

        const detallePromises = detalle.map(item =>
            client.query(
                'INSERT INTO Detalle_Factura(Factura_ID, Producto_ID, Cantidad, Precio_Total_Linea) VALUES($1, $2, $3, $4) RETURNING *',
                [factura.facturaid, item.producto_id, item.cantidad, item.precio_total_linea]
            )
        );

        await Promise.all(detallePromises);
        
        await client.query('COMMIT'); // Confirmar la transacción
        
        res.status(201).json({
            message: 'Factura creada exitosamente',
            factura: facturaResult.rows[0],
            detalle: detalle,
        });

    } catch (error) {
        await client.query('ROLLBACK'); // Deshacer la transacción en caso de error
        res.status(500).json({ error: error.message });
    } finally {
        client.release();
    }
};