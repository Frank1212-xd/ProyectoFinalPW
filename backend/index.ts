import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { register, login } from './autenticacion/controlador';
// IMPORTAMOS EL NUEVO CONTROLADOR
import { getStreams, startStream, stopStream } from './streams/controlador';

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.send('API Streaming funcionando 🚀');
});

// Rutas de Autenticación
app.post('/api/register', register);
app.post('/api/login', login);

// --- RUTAS DE STREAMING (NUEVO) ---
app.get('/api/streams', getStreams);       // Ver lista
app.post('/api/streams/start', startStream); // Iniciar
app.delete('/api/streams/stop/:id', stopStream); // Terminar

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});