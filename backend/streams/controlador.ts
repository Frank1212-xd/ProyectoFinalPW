// ARCHIVO: backend/streams/controlador.ts
import { Request, Response } from 'express';

// Base de datos en memoria para los directos
let streamsDB: any[] = [];

// OBTIENE TODOS LOS STREAMS ACTIVOS
export const getStreams = (req: Request, res: Response) => {
    res.json(streamsDB);
};

// INICIA UN STREAM (Lo guarda en la lista)
export const startStream = (req: Request, res: Response) => {
    const { usuario, titulo, categoria, avatar } = req.body;
    
    const newStream = {
        id: Date.now().toString(), // ID único
        usuario,
        titulo,
        categoria,
        viewers: "1 (Tú)", // Empieza con 1 espectador
        avatar: avatar || "S",
        color: "#00ff41", // Color neón por defecto
        isReal: true // Marca para saber que es un usuario real
    };

    streamsDB.push(newStream);
    console.log("Stream iniciado:", newStream);
    
    res.json({ msg: "Stream iniciado", streamId: newStream.id });
};

// FINALIZA UN STREAM (Lo borra de la lista)
export const stopStream = (req: Request, res: Response) => {
    const { id } = req.params;
    streamsDB = streamsDB.filter(s => s.id !== id);
    console.log("Stream finalizado, ID:", id);
    res.json({ msg: "Stream eliminado" });
};