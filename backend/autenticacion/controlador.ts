import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// SIMULACIÓN DE BASE DE DATOS (Tu compañero reemplazará esto con PostgreSQL)
const usersDB: any[] = []; 

export const register = async (req: Request, res: Response) => {
    try {
        const { nombre, email, password } = req.body;

        // 1. Validar si el usuario existe (Lógica de DB pendiente)
        const userExists = usersDB.find(u => u.email === email);
        if (userExists) return res.status(400).json({ msg: 'El usuario ya existe' });

        // 2. HASHEAR PASSWORD (Requerimiento de seguridad) 
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        // 3. Guardar usuario (Aquí tu compañero conectará el ORM/Query)
        const newUser = {
            id: Date.now().toString(), // ID temporal
            nombre,
            email,
            password: passwordHash, // Guardamos el hash, NUNCA el texto plano
            rol: 'espectador', // Por defecto
            monedas: 0,
            nivel: 1
        };
        
        usersDB.push(newUser); // Guardado en memoria temporal

        res.status(201).json({ msg: 'Usuario registrado exitosamente', userId: newUser.id });
    } catch (error) {
        res.status(500).json({ msg: 'Error en el servidor' });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        // 1. Buscar usuario
        const user = usersDB.find(u => u.email === email);
        if (!user) return res.status(400).json({ msg: 'Credenciales inválidas' });

        // 2. COMPARAR PASSWORD (Hash vs Texto plano)
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ msg: 'Credenciales inválidas' });

        // 3. Generar Token (JWT)
        const token = jwt.sign({ id: user.id, rol: user.rol }, process.env.JWT_SECRET || 'secret', {
            expiresIn: '1h'
        });

        res.json({ token, user: { nombre: user.nombre, rol: user.rol, monedas: user.monedas } });
    } catch (error) {
        res.status(500).json({ msg: 'Error al iniciar sesión' });
    }
};