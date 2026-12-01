import React, { useState, useEffect } from 'react';

const RESTO_HINTS = [
  {
    title: "Roles y Acceso Demo Rápido",
    desc: "Inicia sesión con credenciales demo precargadas como Administrador (admin@rest-os.com) o Mesero (mesero@rest-os.com) con un solo clic en la pantalla de acceso."
  },
  {
    title: "Comandero y Punto de Venta (POS)",
    desc: "En el módulo /pos, administra mesas interactivas, asigna comensales, comanda tiempos de cocina y emite tickets de cobro divididos en segundos."
  },
  {
    title: "Pantalla KDS y Carta Pública QR",
    desc: "Monitorea la preparación de comandas en vivo desde /kitchen y ofrece la experiencia de carta móvil sin contacto accediendo a /menu."
  }
];

export default function RestoHints() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(0);

  const storageKey = 'hints_seen_resto_os';

  useEffect(() => {
    try {
      const seen = localStorage.getItem(storageKey);
      if (!seen) {
        const timer = setTimeout(() => {
          setIsOpen(true);
        }, 1000);
        return () => clearTimeout(timer);
      }
    } catch (e) {}
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    try {
      localStorage.setItem(storageKey, 'true');
    } catch (e) {}
  };

  const handleNext = () => {
    if (step < RESTO_HINTS.length - 1) {
      setStep(step + 1);
    } else {
      handleClose();
    }
  };

  const handlePrev = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => {
          setStep(0);
          setIsOpen(true);
        }}
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 99999,
          padding: '10px 16px',
          borderRadius: '16px',
          backgroundColor: '#1C1917',
          color: '#ffffff',
          border: '1px solid #DDD7CB',
          fontSize: '12px',
          fontWeight: 700,
          boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          fontFamily: 'ui-sans-serif, system-ui, sans-serif'
        }}
        title="Ver Tips de Operatividad"
      >
        <span>💡</span>
        <span>Tips de Operatividad</span>
      </button>
    );
  }

  const currentHint = RESTO_HINTS[step];

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        maxWidth: '360px',
        width: 'calc(100vw - 48px)',
        backgroundColor: '#FFFFFF',
        border: '2px solid #1C1917',
        borderRadius: '24px',
        padding: '20px',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
        zIndex: 99999,
        color: '#1C1917',
        fontFamily: 'ui-sans-serif, system-ui, sans-serif',
        textAlign: 'left'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '10px', borderBottom: '1px solid #E5DFD3' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '28px', height: '28px', borderRadius: '10px', backgroundColor: '#FEF3C7', color: '#92400E', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '13px' }}>
            💡
          </div>
          <span style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#78716C' }}>
            Tip {step + 1} de {RESTO_HINTS.length}
          </span>
        </div>
        <button
          onClick={handleClose}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', color: '#78716C', fontSize: '14px', lineHeight: 1 }}
          title="Cerrar"
        >
          ✕
        </button>
      </div>

      <div style={{ margin: '14px 0' }}>
        <h4 style={{ fontWeight: 800, fontSize: '14px', color: '#1C1917', marginBottom: '6px' }}>
          {currentHint.title}
        </h4>
        <p style={{ fontSize: '12px', color: '#57534E', lineHeight: '1.5', margin: 0 }}>
          {currentHint.desc}
        </p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '10px', borderTop: '1px solid #F5F5F4' }}>
        <div style={{ display: 'flex', gap: '4px' }}>
          {RESTO_HINTS.map((_, idx) => (
            <div
              key={idx}
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: idx === step ? '#1C1917' : '#D6D3D1',
                transition: 'all 0.2s ease'
              }}
            />
          ))}
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          {step > 0 && (
            <button
              onClick={handlePrev}
              style={{
                padding: '6px 12px',
                borderRadius: '12px',
                backgroundColor: '#F5F5F4',
                color: '#44403C',
                border: '1px solid #E7E5E4',
                fontSize: '11px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Anterior
            </button>
          )}
          <button
            onClick={handleNext}
            style={{
              padding: '6px 14px',
              borderRadius: '12px',
              backgroundColor: '#1C1917',
              color: '#FFFFFF',
              border: 'none',
              fontSize: '11px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            {step < RESTO_HINTS.length - 1 ? 'Siguiente' : 'Entendido'}
          </button>
        </div>
      </div>
    </div>
  );
}
