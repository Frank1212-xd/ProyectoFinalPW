import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Registro = () => {
  const [formData, setFormData] = useState({ nombre: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Conexión con tu Backend real
      const res = await fetch('http://localhost:4000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (res.ok) {
        alert('¡Cuenta creada con éxito! Ahora inicia sesión.');
        navigate('/login'); // Redirige al login automáticamente
      } else {
        const data = await res.json();
        alert('Error: ' + data.msg);
      }
    } catch (error) {
      alert('Error de conexión con el servidor');
    }
  };

  return (
    <div className="auth-box">
      <h2 className="text-center mb-20">CREAR CUENTA</h2>
      <form onSubmit={handleRegister}>
        <input 
          type="text" placeholder="Tu Nombre" required className="auth-input"
          onChange={(e) => setFormData({...formData, nombre: e.target.value})}
        />
        <input 
          type="email" placeholder="Correo Electrónico" required className="auth-input"
          onChange={(e) => setFormData({...formData, email: e.target.value})}
        />
        <input 
          type="password" placeholder="Contraseña" required className="auth-input"
          onChange={(e) => setFormData({...formData, password: e.target.value})}
        />
        <button type="submit" className="btn-neon">REGISTRARSE</button>
      </form>
      <p className="text-center mt-20 text-muted">
        ¿Ya tienes cuenta? <Link to="/login" className="link-neon">Inicia Sesión</Link>
      </p>
    </div>
  );
};

export default Registro;