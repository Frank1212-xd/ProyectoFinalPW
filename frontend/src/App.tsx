import { Routes, Route } from 'react-router-dom';
import Navbar from './componentes/barranav';
import Login from './login/login';
import { Inicio, Nosotros, TyC } from './paginas/paginas';
import './App.css';
import Registro from './paginas/Registro';
import TiendaRegalos from './paginas/TiendaRegalos';
import ConfiguracionUsuario from './paginas/Configusuario';
import StreamRoom from './paginas/StreamRoom'; // <--- IMPORTAR
import DashboardUnificado from './paginas/DashUnificado';

function App() {
  return (
    <div className="app-layout">
      <Navbar />
      <div className="main-content"> {/* Quitamos 'container' aquí para que el layout de stream sea full width si quiere */}
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/tyc" element={<TyC />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
            <Route path="/dashboard" element={<DashboardUnificado />} />    
          <Route path="/regalos" element={<TiendaRegalos />} />
          <Route path="/configuracion" element={<ConfiguracionUsuario />} />
          {/* NUEVA RUTA DINÁMICA */}
          <Route path="/stream/:id" element={<StreamRoom />} /> 
        </Routes>
      </div>
    </div>
  );
}

export default App;