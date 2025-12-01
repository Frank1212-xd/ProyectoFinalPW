import { Link } from 'react-router-dom';

const Navbar = () => {
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const monedas = user?.rol === 'espectador' ? 100 : 0;

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/';
  };

  return (
    <nav>
      {/* Logo Moderno Negro y Verde */}
      <div className="brand">
        <div className="logo-icon">Sz</div>
        <Link to="/" style={{textDecoration: 'none', color: 'white', marginLeft: 0}}>
          Stream<span className="text-neon">Zone</span>
        </Link>
      </div>
      
      <div className="nav-links">
        <Link to="/">Explorar</Link>
        <Link to="/nosotros">Equipo</Link>
        <Link to="/tyc">Normas</Link>
        
        {user ? (
          <>
            {user.rol === 'espectador' && (
              <span style={{marginRight: '15px', fontSize: '0.9rem', fontWeight: 'bold', color: '#00ff41'}}>
                💎 {monedas} Coins
              </span>
            )}
            
            {/* Avatar circular Verde */}
            <span style={{
                background: '#00ff41', 
                color: 'black',
                padding: '5px 10px', 
                borderRadius: '50%', 
                fontSize: '0.9rem', 
                marginRight: '15px',
                fontWeight: 'bold',
                boxShadow: '0 0 5px #00ff41'
            }}>
              {user.nombre.charAt(0).toUpperCase()}
            </span>

            <button className="nav-btn-login" onClick={handleLogout}>
              Salir
            </button>
          </>
        ) : (
          <Link to="/login">
            <button className="btn-neon" style={{padding: '5px 15px', fontSize: '0.8rem'}}>Login</button>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;