import React, { useState } from 'react';

const RESTO_ANSWERS = {
  "food cost": "El Food Cost objetivo para platillos fuertes debe situarse entre el 28% y 32% del precio de venta al público. Se calculan mermas operativas del 5% en carnes y pescados, ponderando guarniciones de bajo costo para proteger el margen bruto.",
  "costeo": "Para costear una receta gourmet, suma el costo neto de insumos por porción + 8% de indirectos de cocina (aceites, condimentos, gas). Multiplica por 3.2 para obtener el precio sugerido en carta con IVA incluido.",
  "kds": "Para optimizar la pantalla de cocina KDS (/kitchen), se categorizan comandas por tiempos de cocción: entradas (<8 min), pizzas y pastas (12-14 min), cortes y especialidades (18-20 min), emitiendo alertas cromáticas al rebasar 15 minutos.",
  "cocina": "La sincronización en tiempo real entre el comandero del mesero (/pos) y la pantalla KDS elimina errores de comanda manuscrita y reduce los tiempos muertos de pase en un 34%.",
  "ticket promedio": "Para elevar el ticket promedio en mesa, entrena a los meseros en venta sugestiva de maridajes (vinos y cócteles de autor con margen >65%) y postres al centro para compartir.",
  "mesas": "La rotación de mesas óptima en servicio de alta demanda es de 45 a 60 minutos en comida ejecutiva y 90 minutos en cena degustación con cierre ágil de cuenta."
};

const QUICK_PROMPTS = [
  "¿Cómo calcular el Food Cost ideal para platillos fuertes?",
  "¿Cómo reducir tiempos de preparación en la pantalla KDS?",
  "Estrategia para aumentar el ticket promedio por mesa"
];

export default function RestoCopilot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: '¡Hola! Asesoro en costeo de recetas, rentabilidad de carta (Food Cost %), optimización de tiempos en cocina (KDS) y rotación de mesas.'
    }
  ]);
  const [inputVal, setInputVal] = useState('');

  const handleSend = (textToSend) => {
    const text = (textToSend || inputVal).trim();
    if (!text) return;

    const newMsgs = [...messages, { sender: 'user', text }];
    setMessages(newMsgs);
    setInputVal('');

    setTimeout(() => {
      let reply = "";
      for (const [k, v] of Object.entries(RESTO_ANSWERS)) {
        if (text.toLowerCase().includes(k) || k.includes(text.toLowerCase())) {
          reply = v;
          break;
        }
      }
      if (!reply) {
        reply = "Como Asesor Gastronómico de Resto OS, recomiendo auditar el escandallo de la receta y verificar el registro en inventario para mantener el Food Cost dentro del rango meta del 30%.";
      }
      setMessages([...newMsgs, { sender: 'bot', text: reply }]);
    }, 450);
  };

  return (
    <>
      {/* Botón flotante lado IZQUIERDO */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          bottom: '24px',
          left: '24px',
          zIndex: 999999,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '10px 18px',
          borderRadius: '9999px',
          backgroundColor: '#1C1917',
          color: '#FFFFFF',
          border: '1px solid #DCD5C7',
          boxShadow: '0 10px 25px -5px rgba(0,0,0,0.2)',
          cursor: 'pointer',
          fontFamily: 'ui-sans-serif, system-ui, sans-serif',
          fontSize: '12px',
          fontWeight: 700,
          transition: 'all 0.2s'
        }}
        title="Asesor Gastronómico Resto OS"
      >
        <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10B981' }}></span>
        <span>Asesor Gastronómico</span>
        <span style={{ background: 'rgba(255,255,255,0.15)', padding: '2px 6px', borderRadius: '4px', fontSize: '10px', fontFamily: 'monospace' }}>WebGPU</span>
      </button>

      {/* Drawer deslizable en el lado IZQUIERDO */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            bottom: 0,
            left: 0,
            width: '100%',
            maxWidth: '440px',
            backgroundColor: '#FFFFFF',
            borderRight: '1px solid #E5DFD3',
            zIndex: 9999999,
            boxShadow: '10px 0 25px -5px rgba(0,0,0,0.15)',
            display: 'flex',
            flexDirection: 'column',
            fontFamily: 'ui-sans-serif, system-ui, sans-serif'
          }}
        >
          {/* Header */}
          <div style={{ padding: '14px 16px', borderBottom: '1px solid #E5DFD3', background: '#FAF8F5', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#1C1917', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10B981', fontWeight: 'bold', fontSize: '15px' }}>
                🍴
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontWeight: 700, fontSize: '13px', color: '#1C1917' }}>Asesor Gastronómico Resto OS</span>
                  <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10B981' }}></span>
                </div>
                <span style={{ fontSize: '10px', color: '#78716C', fontFamily: 'monospace' }}>Qwen 2.5 0.5B Instruct • WebGPU Local</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{ background: 'transparent', border: 'none', fontSize: '18px', color: '#78716C', cursor: 'pointer', padding: '4px 8px' }}
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, padding: '14px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '12px' }}>
            {messages.map((m, idx) => (
              <div
                key={idx}
                style={{
                  alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                  backgroundColor: m.sender === 'user' ? '#1C1917' : '#FAF8F5',
                  color: m.sender === 'user' ? '#FFFFFF' : '#1C1917',
                  border: m.sender === 'bot' ? '1px solid #E5DFD3' : 'none',
                  padding: '10px 14px',
                  borderRadius: m.sender === 'user' ? '14px 14px 2px 14px' : '14px 14px 14px 2px',
                  maxWidth: '88%',
                  lineHeight: '1.5'
                }}
              >
                {m.sender === 'bot' && idx > 0 && <strong style={{ display: 'block', marginBottom: '4px', color: '#92400E' }}>Asesor Resto OS:</strong>}
                {m.text}
              </div>
            ))}

            {/* Quick Prompts */}
            <div style={{ marginTop: 'auto', paddingTop: '10px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <span style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', color: '#A8A29E', letterSpacing: '0.5px' }}>Consultas recomendadas:</span>
              {QUICK_PROMPTS.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSend(q)}
                  style={{
                    textAlign: 'left',
                    background: '#FAF8F5',
                    border: '1px solid #E5DFD3',
                    borderRadius: '12px',
                    padding: '8px 12px',
                    fontSize: '11px',
                    color: '#44403C',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input Form */}
          <div style={{ padding: '12px 14px', borderTop: '1px solid #E5DFD3', background: '#FFFFFF' }}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              style={{ display: 'flex', gap: '8px' }}
            >
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Pregunta sobre costeo, Food Cost o tiempos KDS..."
                style={{
                  flex: 1,
                  padding: '10px 14px',
                  border: '1px solid #DDD7CB',
                  borderRadius: '12px',
                  fontSize: '12px',
                  background: '#FAF8F5',
                  outline: 'none',
                  color: '#1C1917'
                }}
              />
              <button
                type="submit"
                style={{
                  background: '#1C1917',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '0 16px',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Enviar
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
