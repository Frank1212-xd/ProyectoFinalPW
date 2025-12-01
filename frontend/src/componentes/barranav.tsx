import { Link } from 'react-router-dom';

const Navbar = () => {
  // Leemos el usuario para saber si mostrar monedas o botón de login
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const monedas = user?.rol === 'espectador' ? 100 : 0; // Simulación de saldo

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/';
  };

  return (
    <nav>
      <div className="brand">STREAM<span className="text-neon">ZONE</span></div>
      
      <div className="nav-links">
        <Link to="/">Inicio</Link>
        <Link to="/nosotros">Nosotros</Link>
        <Link to="/tyc">TyC</Link>
        
        {/* Lógica de Usuario vs Visitante */}
        {user ? (
          <>
            {user.rol === 'espectador' && (
              <span style={{marginRight: '20px', color: '#ffcc00', fontWeight: 'bold'}}>
                💰 {monedas}
              </span>
            )}
            <span className="text-neon" style={{marginRight: '20px'}}>
              {user.nombre}
            </span>
            <button className="btn-regresar" style={{marginTop: 0, padding: '5px 10px'}} onClick={handleLogout}>
              Salir
            </button>
          </>
        ) : (
          <Link to="/login" className="nav-btn-login">Ingresar</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;