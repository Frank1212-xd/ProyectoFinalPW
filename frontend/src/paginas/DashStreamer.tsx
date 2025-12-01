import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ModalInfo from '../componentes/ModalInfo'; // Asegúrate de tener este componente creado

const REGALOS_DEFAULT = [
  { id: 1, nombre: "GG Emote", costo: 10, puntos: 5, icono: "👾" },
  { id: 2, nombre: "Aplausos", costo: 50, puntos: 25, icono: "👏" },
];

const NIVELES_DEFAULT = [
  { nivel: 1, puntos: 100 }, { nivel: 2, puntos: 300 }, 
  { nivel: 3, puntos: 600 }, { nivel: 4, puntos: 1000 }, { nivel: 5, puntos: 1500 },
];

const DashboardStreamer = () => {
  const [isLive, setIsLive] = useState(false);
  const [segundos, setSegundos] = useState(0);
  const [horasTotales, setHorasTotales] = useState(42.5);
  const [espectadores, setEspectadores] = useState(0);
  const [rtmpStatus, setRtmpStatus] = useState("DESCONECTADO");
  
  const [alerta, setAlerta] = useState<{nombre: string, regalo: string, icono: string} | null>(null);
  const [regalos, setRegalos] = useState<any[]>([]);
  const [formRegalo, setFormRegalo] = useState({ nombre: '', costo: '', puntos: '', icono: '🎁' });
  const [niveles, setNiveles] = useState<any[]>([]);

  // --- ESTADOS PARA MODALES ---
  const [modal, setModal] = useState({ isOpen: false, title: '', message: '', type: 'info' as 'success'|'error'|'info' });
  
  // Nuevo: Estado para guardar el ID del regalo que queremos borrar
  const [idEliminar, setIdEliminar] = useState<number | null>(null);

  const showModal = (title: string, message: string, type: 'success'|'error'|'info' = 'success') => {
    setModal({ isOpen: true, title, message, type });
  };

  useEffect(() => {
    const regalosDB = localStorage.getItem('regalos_db');
    if (regalosDB) setRegalos(JSON.parse(regalosDB));
    else setRegalos(REGALOS_DEFAULT);

    const nivelesDB = localStorage.getItem('niveles_db');
    if (nivelesDB) setNiveles(JSON.parse(nivelesDB));
    else setNiveles(NIVELES_DEFAULT);

    const storedHours = localStorage.getItem('streamer_horas_totales');
    if (storedHours) setHorasTotales(Number(storedHours));

    const activeSession = localStorage.getItem('stream_start_time');
    if (activeSession) {
      const startTime = parseInt(activeSession, 10);
      const now = Date.now();
      const diffSeconds = Math.floor((now - startTime) / 1000);
      setIsLive(true);
      setSegundos(diffSeconds);
      setRtmpStatus("CONECTADO (RECUPERADO)");
    }
  }, []);

  useEffect(() => {
    let intervalo: any = null;
    if (isLive) {
      intervalo = setInterval(() => {
        const startTimeStr = localStorage.getItem('stream_start_time');
        if (startTimeStr) {
          const startTime = parseInt(startTimeStr, 10);
          setSegundos(Math.floor((Date.now() - startTime) / 1000));
        }
        setEspectadores(Math.floor(Math.random() * (150 - 100) + 100)); 
        setRtmpStatus("CONECTADO (4000 kbps)");
      }, 1000);
    } else {
      clearInterval(intervalo);
      setEspectadores(0);
      setRtmpStatus("DESCONECTADO");
    }
    return () => clearInterval(intervalo);
  }, [isLive]);

  const toggleTransmision = () => {
    if (isLive) {
      const horasSesion = segundos / 3600;
      const nuevasHorasTotales = horasTotales + horasSesion;
      setHorasTotales(nuevasHorasTotales);
      localStorage.setItem('streamer_horas_totales', nuevasHorasTotales.toString());
      localStorage.removeItem('stream_start_time');
      setSegundos(0);
      setIsLive(false);
      setRtmpStatus("DESCONECTADO");
      showModal("RESUMEN DEL DIRECTO", `Has finalizado la transmisión.\n\n⏱️ Duración: ${formatearTiempo(segundos)}\n📊 Horas sumadas: +${horasSesion.toFixed(4)}h`);
    } else {
      const now = Date.now();
      localStorage.setItem('stream_start_time', now.toString());
      setIsLive(true);
      setRtmpStatus("CONECTANDO AL SERVIDOR...");
    }
  };

  const handleCrearRegalo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRegalo.nombre || !formRegalo.costo) return;
    const nuevo = { id: Date.now(), nombre: formRegalo.nombre, costo: Number(formRegalo.costo), puntos: Number(formRegalo.puntos), icono: formRegalo.icono };
    const nuevaLista = [...regalos, nuevo];
    setRegalos(nuevaLista);
    localStorage.setItem('regalos_db', JSON.stringify(nuevaLista));
    setFormRegalo({ nombre: '', costo: '', puntos: '', icono: '🎁' });
    showModal("¡REGALO CREADO!", `El regalo "${nuevo.nombre}" ahora está disponible en la tienda.`);
  };

  // 1. En lugar de borrar directo, guardamos el ID y abrimos el modal de confirmación
  const solicitarEliminar = (id: number) => {
    setIdEliminar(id);
  };

  // 2. Esta función se ejecuta si el usuario dice "SÍ" en el modal
  const confirmarEliminar = () => {
    if (idEliminar !== null) {
      const filtrados = regalos.filter(r => r.id !== idEliminar);
      setRegalos(filtrados);
      localStorage.setItem('regalos_db', JSON.stringify(filtrados));
      setIdEliminar(null); // Cerramos modal
      showModal("ELIMINADO", "El regalo ha sido eliminado correctamente.", "info");
    }
  };

  const handleCambioPuntos = (nivelId: number, nuevosPuntos: string) => {
    const nuevosNiveles = niveles.map(n => n.nivel === nivelId ? { ...n, puntos: Number(nuevosPuntos) } : n);
    setNiveles(nuevosNiveles);
  };

  const guardarNiveles = () => {
    localStorage.setItem('niveles_db', JSON.stringify(niveles));
    showModal("CONFIGURACIÓN GUARDADA", "Los requisitos de nivel han sido actualizados para tu comunidad.");
  };

  const simularEvento = () => {
    setAlerta({ nombre: "Fan_Numero1", regalo: "Regalo Sorpresa", icono: "🎁" });
    setTimeout(() => setAlerta(null), 4000);
  };

  const formatearTiempo = (seg: number) => {
    const h = Math.floor(seg / 3600);
    const m = Math.floor((seg % 3600) / 60);
    const s = seg % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="container text-center">
      
      {/* --- MODAL INFORMATIVO (Éxito/Info) --- */}
      <ModalInfo 
        isOpen={modal.isOpen} 
        onClose={() => setModal({...modal, isOpen: false})} 
        title={modal.title} 
        message={modal.message}
        type={modal.type}
      />

      {/* --- MODAL DE CONFIRMACIÓN DE ELIMINACIÓN (Reemplaza al window.confirm) --- */}
      {idEliminar !== null && (
        <div className="modal-overlay">
          <div className="modal-box text-center" style={{border: '2px solid #ff0000'}}>
            <h2 className="text-red" style={{marginTop: 0}}>¿ELIMINAR REGALO?</h2>
            <p className="text-muted">Esta acción no se puede deshacer.</p>
            
            <div style={{display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '20px'}}>
              <button 
                onClick={() => setIdEliminar(null)} // Cancelar
                className="btn-regresar" 
                style={{marginTop: 0, borderColor: '#fff', color: '#fff'}}
              >
                CANCELAR
              </button>
              <button 
                onClick={confirmarEliminar} // Confirmar
                className="btn-delete" 
                style={{width: 'auto', padding: '10px 20px', marginTop: 0}}
              >
                SÍ, ELIMINAR
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Overlay de Regalo Recibido */}
      {alerta && (
        <div className="gift-overlay">
          <span className="gift-icon-big">{alerta.icono}</span>
          <div className="gift-text">
            <span className="text-neon bold">{alerta.nombre}</span> envió <br />
            <span className="text-muted">{alerta.regalo}</span>
          </div>
        </div>
      )}

      <div className="dashboard-header">
        <h1 className="text-neon">PANEL DE STREAMER</h1>
        <div style={{display: 'flex', justifyContent: 'center', gap: '20px', alignItems: 'center'}}>
            <p className="text-muted mb-0">Estado: {isLive ? <span className="live-badge">EN VIVO</span> : "OFFLINE"}</p>
            <p style={{fontSize: '0.8rem', color: isLive ? '#00ff41' : '#666', fontWeight: 'bold'}}>
               📡 SEÑAL: {rtmpStatus}
            </p>
        </div>
      </div>
      
      <div className="dashboard-stats">
        <div className={`stat-card ${isLive ? 'active' : ''}`}>
          <h2 className={`stat-number ${isLive ? 'text-red' : ''}`}>{formatearTiempo(segundos)}</h2>
          <p className="text-muted">Tiempo de Sesión</p>
        </div>
        
        <div className="stat-card">
          <h2 className="stat-number text-neon">{horasTotales.toFixed(4)} h</h2>
          <p className="text-muted">Total Acumulado</p>
        </div>

        <div className="stat-card">
          <h2 className={`stat-number ${isLive ? 'text-neon' : ''}`}>{espectadores}</h2>
          <p className="text-muted">Espectadores</p>
        </div>
      </div>
      
      <div className="btn-group">
        <button 
          onClick={toggleTransmision} 
          className={`btn-neon ${isLive ? 'btn-live-stop' : 'btn-live-start'}`}
        >
          {isLive ? 'FINALIZAR STREAM' : 'INICIAR STREAM'}
        </button>
        <button onClick={simularEvento} className="btn-secondary">🎁 Probar Alerta</button>
      </div>

      <div className="dashboard-layout">
        <div className="dashboard-panel">
          <h2 className="section-title">Gestión de Regalos</h2>
          <div className="form-box">
            <h4 className="text-center mt-20">Crear Nuevo</h4>
            <form onSubmit={handleCrearRegalo}>
              <input type="text" placeholder="Nombre" required className="auth-input" value={formRegalo.nombre} onChange={e => setFormRegalo({...formRegalo, nombre: e.target.value})} />
              <div className="input-row">
                <input type="number" placeholder="Costo" required className="auth-input" value={formRegalo.costo} onChange={e => setFormRegalo({...formRegalo, costo: e.target.value})} />
                <input type="number" placeholder="Puntos" required className="auth-input" value={formRegalo.puntos} onChange={e => setFormRegalo({...formRegalo, puntos: e.target.value})} />
              </div>
              <button type="submit" className="btn-neon w-100">AGREGAR</button>
            </form>
          </div>
          <div className="gift-grid">
            {regalos.map((r) => (
              <div key={r.id} className="gift-card">
                <div className="gift-icon-big">{r.icono}</div>
                <h5>{r.nombre}</h5>
                <div className="gift-info-row">
                  <span className="text-neon">💰 {r.costo}</span>
                  <span>+{r.puntos}pts</span>
                </div>
                {/* Cambiamos onClick para usar la nueva función */}
                <button onClick={() => solicitarEliminar(r.id)} className="btn-delete">BORRAR</button>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-panel">
          <h2 className="section-title">Configurar Niveles</h2>
          <div className="level-config-box">
            {niveles.map((n) => (
              <div key={n.nivel} className="level-row">
                <label className="text-neon bold">NIVEL {n.nivel}</label>
                <div className="level-input-group">
                  <input type="number" value={n.puntos} onChange={(e) => handleCambioPuntos(n.nivel, e.target.value)} className="auth-input input-small" />
                  <span className="text-muted">pts</span>
                </div>
              </div>
            ))}
            <button onClick={guardarNiveles} className="btn-neon w-100">GUARDAR CAMBIOS</button>
          </div>
        </div>
      </div>

      <div className="text-center mt-40">
        <Link to="/"><button className="btn-regresar">Volver al Inicio</button></Link>
      </div>
    </div>
  );
};

export default DashboardStreamer;