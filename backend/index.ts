import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { register, login } from './autenticacion/controlador';

dotenv.config(); // Carga variables de entorno

const app = express();

// Middlewares
app.use(express.json());
app.use(cors()); // Permite conexión con el Frontend

// Rutas
app.get('/', (req, res) => {
    res.send('API Streaming funcionando 🚀');
});

// Rutas de Autenticación (Cumple Historia #12 y #13) 
app.post('/api/auth/register', register);
app.post('/api/auth/login', login);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
    console.log(`Modo: Desarrollo (Sin conexión a Postgres activa)`);
});