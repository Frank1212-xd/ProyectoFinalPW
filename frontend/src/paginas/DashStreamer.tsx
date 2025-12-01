import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const REGALOS_DEFAULT = [
  { id: 1, nombre: "GG Emote", costo: 10, puntos: 5, icono: "👾" },
  { id: 2, nombre: "Aplausos", costo: 50, puntos: 25, icono: "👏" },
];

const NIVELES_DEFAULT = [
  { nivel: 1, puntos: 100 }, { nivel: 2, puntos: 300 }, 
  { nivel: 3, puntos: 600 }, { nivel: 4, puntos: 1000 }, { nivel: 5, puntos: 1500 },
];

const DashboardStreamer = () => {
  // Estados de la sesión
  const [isLive, setIsLive] = useState(false);
  const [segundos, setSegundos] = useState(0);
  const [horasTotales, setHorasTotales] = useState(42.5);
  const [espectadores, setEspectadores] = useState(0);
  const [rtmpStatus, setRtmpStatus] = useState("DESCONECTADO"); // Simulador RTMP
  
  // Alertas y Gestión
  const [alerta, setAlerta] = useState<{nombre: string, regalo: string, icono: string} | null>(null);
  const [regalos, setRegalos] = useState<any[]>([]);
  const [formRegalo, setFormRegalo] = useState({ nombre: '', costo: '', puntos: '', icono: '🎁' });
  const [niveles, setNiveles] = useState<any[]>([]);

  // --- 1. RECUPERACIÓN DE SESIÓN (TOLERANCIA A FALLOS) ---
  useEffect(() => {
    // Cargar Regalos y Niveles
    const regalosDB = localStorage.getItem('regalos_db');
    if (regalosDB) setRegalos(JSON.parse(regalosDB));
    else setRegalos(REGALOS_DEFAULT);

    const nivelesDB = localStorage.getItem('niveles_db');
    if (nivelesDB) setNiveles(JSON.parse(nivelesDB));
    else setNiveles(NIVELES_DEFAULT);

    // Cargar Horas Totales guardadas
    const storedHours = localStorage.getItem('streamer_horas_totales');
    if (storedHours) setHorasTotales(Number(storedHours));

    // RECUPERAR SESIÓN EN VIVO (La magia del Req #29)
    const activeSession = localStorage.getItem('stream_start_time');
    if (activeSession) {
      // Si hay una sesión guardada, calculamos cuánto tiempo ha pasado realmente
      const startTime = parseInt(activeSession, 10);
      const now = Date.now();
      const diffSeconds = Math.floor((now - startTime) / 1000);
      
      setIsLive(true);
      setSegundos(diffSeconds); // Restaurar tiempo exacto
      setRtmpStatus("CONECTADO (RECUPERADO)");
    }
  }, []);

  // --- 2. PRECISIÓN DE TIEMPO (CRONÓMETRO REAL) ---
  useEffect(() => {
    let intervalo: any = null;

    if (isLive) {
      intervalo = setInterval(() => {
        // En lugar de sumar 1, recalculamos contra la hora de inicio para evitar desfases
        const startTimeStr = localStorage.getItem('stream_start_time');
        if (startTimeStr) {
          const startTime = parseInt(startTimeStr, 10);
          setSegundos(Math.floor((Date.now() - startTime) / 1000));
        }

        // Simular RTMP y Espectadores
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

  // --- LÓGICA DE INICIO / FIN CON SEGURIDAD ---
  const toggleTransmision = () => {
    if (isLive) {
      // FINALIZAR:
      // 1. Calcular horas exactas de esta sesión
      const horasSesion = segundos / 3600;
      const nuevasHorasTotales = horasTotales + horasSesion;
      
      setHorasTotales(nuevasHorasTotales);
      
      // 2. Guardar en BD persistente
      localStorage.setItem('streamer_horas_totales', nuevasHorasTotales.toString());
      
      // 3. Limpiar sesión de "Recuperación"
      localStorage.removeItem('stream_start_time');
      
      setSegundos(0);
      setIsLive(false);
      setRtmpStatus("DESCONECTADO");
      alert(`Directo finalizado correctamente. Se han registrado ${horasSesion.toFixed(4)} horas con precisión.`);
    } else {
      // INICIAR:
      // 1. Guardar la marca de tiempo exacta de inicio (timestamp)
      const now = Date.now();
      localStorage.setItem('stream_start_time', now.toString());
      
      setIsLive(true);
      setRtmpStatus("CONECTANDO AL SERVIDOR...");
    }
  };

  // --- OTRAS FUNCIONES (Regalos, Niveles, Alertas) ---
  const handleCrearRegalo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRegalo.nombre || !formRegalo.costo) return;
    const nuevo = { id: Date.now(), nombre: formRegalo.nombre, costo: Number(formRegalo.costo), puntos: Number(formRegalo.puntos), icono: formRegalo.icono };
    const nuevaLista = [...regalos, nuevo];
    setRegalos(nuevaLista);
    localStorage.setItem('regalos_db', JSON.stringify(nuevaLista));
    setFormRegalo({ nombre: '', costo: '', puntos: '', icono: '🎁' });
  };

  const handleEliminarRegalo = (id: number) => {
    if (window.confirm("¿Eliminar regalo?")) {
      const filtrados = regalos.filter(r => r.id !== id);
      setRegalos(filtrados);
      localStorage.setItem('regalos_db', JSON.stringify(filtrados));
    }
  };

  const handleCambioPuntos = (nivelId: number, nuevosPuntos: string) => {
    const nuevosNiveles = niveles.map(n => n.nivel === nivelId ? { ...n, puntos: Number(nuevosPuntos) } : n);
    setNiveles(nuevosNiveles);
  };

  const guardarNiveles = () => {
    localStorage.setItem('niveles_db', JSON.stringify(niveles));
    alert("✅ Configuración guardada");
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
      {/* Alerta Overlay */}
      {alerta && (
        <div className="gift-overlay">
          <span className="gift-icon-big">{alerta.icono}</span>
          <div className="gift-text">
            <span className="text-neon bold">{alerta.nombre}</span> envió <br />
            <span className="text-muted">{alerta.regalo}</span>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="dashboard-header">
        <h1 className="text-neon">PANEL DE STREAMER</h1>
        <div style={{display: 'flex', justifyContent: 'center', gap: '20px', alignItems: 'center'}}>
            <p className="text-muted mb-0">Estado: {isLive ? <span className="live-badge">EN VIVO</span> : "OFFLINE"}</p>
            {/* Indicador RTMP (Simulado) */}
            <p style={{fontSize: '0.8rem', color: isLive ? '#00ff41' : '#666', fontWeight: 'bold'}}>
               📡 SEÑAL: {rtmpStatus}
            </p>
        </div>
      </div>
      
      {/* Stats */}
      <div className="dashboard-stats">
        <div className={`stat-card ${isLive ? 'active' : ''}`}>
          <h2 className={`stat-number ${isLive ? 'text-red' : ''}`}>{formatearTiempo(segundos)}</h2>
          <p className="text-muted">Tiempo de Sesión</p>
        </div>
        <div className="stat-card">
          <h2 className="stat-number text-neon">{horasTotales.toFixed(4)} h</h2>
          <p className="text-muted">Total Acumulado</p>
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
        {/* Gestión de Regalos */}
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
                <button onClick={() => handleEliminarRegalo(r.id)} className="btn-delete">BORRAR</button>
              </div>
            ))}
          </div>
        </div>

        {/* Config Niveles */}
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