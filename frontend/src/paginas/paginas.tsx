import { Link } from 'react-router-dom';

export const Inicio = () => (
  <div className="container text-center">
    <h1>Bienvenido a <span className="text-neon">STREAMZONE</span></h1>
    <p className="hero-subtitle">La plataforma para la próxima generación de gamers.</p>
    <div className="hero-actions">
      <Link to="/login"><button className="btn-neon" style={{width: 'auto'}}>Empezar</button></Link>
    </div>
  </div>
);

export const Nosotros = () => {
    // Aquí pon tu array de equipo si quieres mostrarlo completo
    return (
        <div className="container text-center">
            <h1>Nuestro <span className="text-neon">Equipo</span></h1>
            <p>Aquí va la lista de integrantes...</p>
            <Link to="/"><button className="btn-regresar">Regresar</button></Link>
        </div>
    );
};

export const TyC = () => (
  <div className="container">
    <h1 className="text-center">Términos y <span className="text-neon">Condiciones</span></h1>
    <div className="text-center mb-20">
      <img src="https://via.placeholder.com/800x300/111/00ff41?text=Politicas" alt="Banner" style={{maxWidth:'100%'}}/>
    </div>
    <div className="text-justify hero-subtitle">
      <p>1. Respeto ante todo.</p>
      <p>2. No contenido prohibido.</p>
    </div>
    <div className="text-center"><Link to="/"><button className="btn-regresar">Regresar</button></Link></div>
  </div>
);