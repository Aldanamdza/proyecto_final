import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';

import authRoutes from './src/routes/auth.routes.js';
import productsRoutes from './src/routes/products.routes.js';
import { errorHandler } from './src/middlewares/error.middleware.js';

const app = express();

// Middlewares globales
app.use(cors());
app.use(bodyParser.json());

// Ruta principal
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'API funcionando correctamente'
    });
});

// Rutas de la aplicación
app.use('/auth', authRoutes);
app.use('/api/products', productsRoutes);

// 404 para rutas inexistentes
app.use((req, res) => {
    res.status(404).json({
        message: 'Ruta no encontrada'
    });
});

// Middleware global de manejo de errores (siempre al final)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor funcionando en puerto ${PORT}`);
});
