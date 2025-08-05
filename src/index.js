// vetpharma-api/src/index.js

const express = require('express');
const app = express();
const clienteRoutes = require('./routes/clienteRoutes');
const productoRoutes = require('./routes/productoRoutes');
const facturaRoutes = require('./routes/facturaRoutes');

// Importamos el pool y la función query
const { pool, query } = require('./db'); 

// Middleware para procesar JSON en las peticiones
app.use(express.json());

// Montar las rutas en sus respectivos endpoints
app.use('/api/clientes', clienteRoutes);
app.use('/api/productos', productoRoutes);
app.use('/api/facturas', facturaRoutes);

// Manejador de errores básico
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Algo salió mal!');
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, async () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
    try {
        await query('SELECT NOW()');
        console.log('Conexión a la base de datos exitosa.');
    } catch (err) {
        console.error('Error al conectar a la base de datos:', err);
    }
});