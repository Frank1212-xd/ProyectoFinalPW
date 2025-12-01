import { Routes, Route } from 'react-router-dom';
import Navbar from './componentes/barranav';
import Login from './login/login';
import { Inicio, Nosotros, TyC } from './paginas/paginas';
import './App.css';
import DashboardEspectador from './paginas/DashEspectador';
import DashboardStreamer from './paginas/DashStreamer';
import Registro from './paginas/Registro';

// Nota: Deberías mover Registro y Dashboards a sus propios archivos en /pages también.
// Por brevedad, asumo que ya entiendes el proceso y puedes moverlos tú mismo o dejarlos si prefieres.

// Ejemplo rápido de componentes que faltan mover (para que no te de error al copiar):

function App() {
  return (
    <div className="container">
      {/* El Navbar ahora es un componente independiente */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/tyc" element={<TyC />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/dashboard-espectador" element={<DashboardEspectador />} />
        <Route path="/dashboard-streamer" element={<DashboardStreamer/>} />
      </Routes>
    </div>
  );
}

export default App;