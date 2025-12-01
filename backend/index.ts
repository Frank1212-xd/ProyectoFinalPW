import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { register, login } from './autenticacion/controlador';

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.send('API Streaming funcionando 🚀');
});

// --- CORRECCIÓN AQUÍ ---
// Quitamos "/auth" para que coincida con el frontend (/api/login)
app.post('/api/register', register);
app.post('/api/login', login);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});