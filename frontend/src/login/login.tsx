import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:4000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        
        // Redirección según rol
        if (data.user.rol === 'streamer') {
          navigate('/dashboard-streamer');
        } else {
          navigate('/dashboard-espectador');
        }
      } else {
        alert('Error: ' + data.msg);
      }
    } catch (error) {
      alert('Error de conexión');
    }
  };

  return (
    <div className="auth-box">
      <h2 className="text-center mb-20">INICIAR SESIÓN</h2>
      <form onSubmit={handleLogin}>
        <input 
          type="email" placeholder="Email" className="auth-input"
          value={email} onChange={(e) => setEmail(e.target.value)}
        />
        <input 
          type="password" placeholder="Contraseña" className="auth-input"
          value={password} onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className="btn-neon">ENTRAR</button>
      </form>
      <p className="text-center mt-20 text-muted">
        ¿No tienes cuenta? <Link to="/registro" className="link-neon">Regístrate aquí</Link>
      </p>
    </div>
  );
};

export default Login;