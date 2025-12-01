import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ModalInfo from '../componentes/ModalInfo'; // <--- IMPORTAR

const DashboardEspectador = () => {
  const userStr = localStorage.getItem('user');
  const baseUser = userStr ? JSON.parse(userStr) : { nombre: 'Invitado' };
  
  const [monedas, setMonedas] = useState(baseUser.monedas !== undefined ? baseUser.monedas : 100);
  const [puntos, setPuntos] = useState(baseUser.puntos !== undefined ? baseUser.puntos : 1250);
  const [nivel] = useState(5);

  const [mostrarPasarela, setMostrarPasarela] = useState(false);
  const [montoRecarga, setMontoRecarga] = useState(100);
  const [procesando, setProcesando] = useState(false);
  const [tarjeta, setTarjeta] = useState({ numero: '', exp: '', cvv: '' });
  const [regalos, setRegalos] = useState<any[]>([]);

  // --- ESTADO DEL MODAL DE INFORMACIÓN ---
  const [modal, setModal] = useState({ isOpen: false, title: '', message: '', type: 'info' as 'success'|'error'|'info' });

  const showModal = (title: string, message: string, type: 'success'|'error'|'info' = 'success') => {
    setModal({ isOpen: true, title, message, type });
  };

  useEffect(() => {
    const updatedUser = { ...baseUser, monedas, puntos };
    localStorage.setItem('user', JSON.stringify(updatedUser));
  }, [monedas, puntos]);

  useEffect(() => {
    const regalosGuardados = localStorage.getItem('regalos_db');
    if (regalosGuardados) setRegalos(JSON.parse(regalosGuardados));
    else setRegalos([{ id: 1, nombre: "GG Emote", costo: 10, puntos: 5, icono: "👾" }]);
  }, []);

  const handleEnviarRegalo = (regalo: any) => {
    if (monedas >= regalo.costo) {
      setMonedas((prev: number) => prev - regalo.costo);
      setPuntos((prev: number) => prev + regalo.puntos);
      // MODAL DE ÉXITO
      showModal("¡REGALO ENVIADO!", `Has enviado ${regalo.nombre} al streamer.\n\n💰 -${regalo.costo} Monedas\n⭐ +${regalo.puntos} Puntos`);
    } else {
      // MODAL DE ERROR
      showModal("SALDO INSUFICIENTE", `No tienes suficientes monedas para enviar ${regalo.nombre}.\nNecesitas ${regalo.costo - monedas} monedas más.`, 'error');
    }
  };

  const handlePagar = (e: React.FormEvent) => {
    e.preventDefault();
    setProcesando(true);
    setTimeout(() => {
      setProcesando(false);
      setMostrarPasarela(false);
      setMonedas((prev: number) => prev + Number(montoRecarga));
      // MODAL DE RECIBO
      showModal("PAGO EXITOSO ✅", `Se han agregado ${montoRecarga} monedas a tu cuenta.\n\nGracias por tu compra.`);
      setTarjeta({ numero: '', exp: '', cvv: '' });
    }, 2000);
  };

  return (
    <div className="container">
      
      {/* MODAL DE INFORMACIÓN (Reemplaza alertas) */}
      <ModalInfo 
        isOpen={modal.isOpen} 
        onClose={() => setModal({...modal, isOpen: false})} 
        title={modal.title} 
        message={modal.message}
        type={modal.type}
      />

      {/* MODAL PASARELA (Este es el formulario de pago) */}
      {mostrarPasarela && (
        <div className="modal-overlay">
          <div className="modal-box">
            <button onClick={() => setMostrarPasarela(false)} className="close-btn">✕</button>
            <h2 className="text-center">Pasarela Segura 🔒</h2>
            <form onSubmit={handlePagar}>
              <label className="text-muted">Selecciona Monto</label>
              <select className="auth-input" value={montoRecarga} onChange={(e) => setMontoRecarga(Number(e.target.value))}>
                <option value={100}>100 Monedas ($10.00)</option>
                <option value={500}>500 Monedas ($50.00)</option>
              </select>

              <label className="text-muted">Tarjeta</label>
              <input type="text" placeholder="0000 0000 0000 0000" required className="auth-input" maxLength={19} value={tarjeta.numero} onChange={e => setTarjeta({...tarjeta, numero: e.target.value})} />
              <div className="input-row">
                <input type="text" placeholder="MM/YY" required className="auth-input" maxLength={5} value={tarjeta.exp} onChange={e => setTarjeta({...tarjeta, exp: e.target.value})} />
                <input type="password" placeholder="CVV" required className="auth-input" maxLength={3} value={tarjeta.cvv} onChange={e => setTarjeta({...tarjeta, cvv: e.target.value})} />
              </div>

              <button type="submit" className="btn-neon w-100" disabled={procesando}>
                {procesando ? 'PROCESANDO...' : 'PAGAR AHORA'}
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="profile-header">
        <div className="profile-avatar">
            {baseUser.nombre.charAt(0).toUpperCase()}
        </div>
        <div>
            <h1 className="profile-name">{baseUser.nombre}</h1>
            <p className="text-muted">Espectador • <span className="text-neon">Nivel {nivel}</span></p>
        </div>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h2 className="stat-number">{puntos.toLocaleString()}</h2>
          <p className="text-muted">Puntos</p>
        </div>
        
        <div className="stat-card money">
          <h2 className="stat-number text-neon">💰 {monedas.toLocaleString()}</h2>
          <p className="text-muted">Saldo</p>
          <button onClick={() => setMostrarPasarela(true)} className="btn-recargar">+ RECARGAR</button>
        </div>
      </div>

      <h3 className="section-title">Tienda de Regalos</h3>
      <div className="gift-grid">
        {regalos.map((regalo) => (
          <div key={regalo.id} className="gift-card">
            <span className="gift-icon-big">{regalo.icono}</span>
            <h4>{regalo.nombre}</h4>
            <div className="gift-info-row">
              <span className={monedas >= regalo.costo ? "text-neon" : "text-muted"}>💰 {regalo.costo}</span>
              <span className="text-muted">+{regalo.puntos}pts</span>
            </div>
            <button 
              onClick={() => handleEnviarRegalo(regalo)} 
              className="btn-neon w-100 mt-20"
              disabled={monedas < regalo.costo}
            >
              ENVIAR
            </button>
          </div>
        ))}
      </div>
      
      <div className="text-center mt-40">
        <Link to="/"><button className="btn-regresar">Volver al Inicio</button></Link>
      </div>
    </div>
  );
};

export default DashboardEspectador;