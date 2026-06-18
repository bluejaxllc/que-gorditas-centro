import { useState } from 'react';
import { Printer, ArrowLeft } from 'lucide-react';

const QR_URL = "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https://que-gorditas-centro.vercel.app/%23calificanos&color=000000&bgcolor=ffffff&margin=10";

export default function Memorabilia() {
  const [activeTemplate, setActiveTemplate] = useState('table-tent');
  const [theme, setTheme] = useState('pizarra');

  const handlePrint = () => { window.print(); };

  const brandColor = theme === 'pizarra' ? '#F5B041' : '#b95d18';
  const bgColor = theme === 'pizarra' ? '#121216' : '#ffffff';
  const textColor = theme === 'pizarra' ? '#ffffff' : '#111111';
  const mutedColor = theme === 'pizarra' ? '#9ca3af' : '#6b7280';
  const borderColor = theme === 'pizarra' ? '#F5B041' : '#b95d18';

  return (
    <div style={{ minHeight: '100vh', background: '#09090b', backgroundImage: 'radial-gradient(at 0% 0%, rgba(245,176,65,0.08) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(185,93,24,0.06) 0px, transparent 50%)', color: 'white', fontFamily: "'Outfit', sans-serif", padding: '2rem' }}>
      
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800;900&family=Outfit:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&display=swap');
        @media print {
          body * { visibility: hidden !important; }
          .printable-area, .printable-area * { visibility: visible !important; }
          .printable-area { position: fixed !important; left: 0 !important; top: 0 !important; width: 8.5in !important; height: 11in !important; margin: 0 !important; box-shadow: none !important; }
          .dashboard-sidebar { display: none !important; }
          .preview-wrapper { display: block !important; background: none !important; padding: 0 !important; border-radius: 0 !important; }
        }
        .tmpl-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 1rem; cursor: pointer; transition: all 0.3s ease; text-align: left; }
        .tmpl-card:hover { background: rgba(255,255,255,0.06); border-color: rgba(245,176,65,0.4); }
        .tmpl-card.active { background: rgba(245,176,65,0.1); border-color: #F5B041; box-shadow: 0 0 15px rgba(245,176,65,0.15); }
        .theme-toggle-row { display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; background: rgba(0,0,0,0.3); padding: 4px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.08); }
        .theme-btn { background: none; border: none; color: #a1a1aa; padding: 8px 12px; font-size: 0.85rem; font-weight: 600; border-radius: 7px; cursor: pointer; transition: all 0.2s ease; font-family: 'Outfit', sans-serif; }
        .theme-btn.active { background: #F5B041; color: #000; box-shadow: 0 4px 10px rgba(245,176,65,0.3); }
        .print-btn { width: 100%; margin-top: 1.5rem; background: linear-gradient(135deg, #F5B041 0%, #b95d18 100%); color: #000; border: none; padding: 1rem; border-radius: 12px; font-size: 1rem; font-weight: 700; cursor: pointer; box-shadow: 0 8px 24px rgba(245,176,65,0.3); transition: all 0.3s ease; display: flex; align-items: center; justify-content: center; gap: 0.5rem; font-family: 'Outfit', sans-serif; }
        .print-btn:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(245,176,65,0.5); }
        .cutting-mat { background-color: #1a4335; background-image: linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px); background-size: 20px 20px; padding: 40px; border-radius: 20px; border: 8px solid #0f2c22; box-shadow: inset 0 0 40px rgba(0,0,0,0.7), 0 25px 65px rgba(0,0,0,0.6); position: relative; display: flex; justify-content: center; align-items: center; }
        .cutting-mat::after { content: '★ CAMPO DE EDICIÓN — CORTAR EN LÍNEAS DE CORTE ★'; position: absolute; bottom: 12px; right: 25px; color: rgba(255,255,255,0.08); font-size: 0.7rem; font-weight: 800; letter-spacing: 3px; pointer-events: none; }
        .cutting-mat::before { content: 'CARTA — 8.5" x 11"'; position: absolute; top: 12px; left: 25px; color: rgba(255,255,255,0.08); font-size: 0.7rem; font-weight: 800; letter-spacing: 2px; pointer-events: none; }
      `}</style>

      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '2.5rem', maxWidth: '1280px', margin: '0 auto', alignItems: 'start' }}>
        
        {/* Sidebar */}
        <div className="dashboard-sidebar" style={{ background: 'rgba(18,18,24,0.7)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '1.75rem', boxShadow: '0 15px 35px rgba(0,0,0,0.5)' }}>
          <a href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#a1a1aa', textDecoration: 'none', fontWeight: 500, fontSize: '0.9rem', marginBottom: '1.5rem', transition: 'all 0.3s ease' }}>
            <ArrowLeft size={16} /> Volver al sitio
          </a>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', paddingBottom: '1.25rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            <img src="/logo.svg" alt="Que Gorditas Logo" style={{ height: 40, width: 40, objectFit: 'contain', borderRadius: '8px' }} />
            <h2 style={{ fontFamily: "'Cinzel', serif", fontWeight: 800, fontSize: '1.1rem', letterSpacing: '0.5px', margin: 0 }}>
              Que <span style={{ color: '#F5B041' }}>Gorditas</span>
            </h2>
          </div>
          
          <h3 style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.75rem', color: 'white' }}>Elige Plantilla</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <div className={`tmpl-card ${activeTemplate === 'table-tent' ? 'active' : ''}`} onClick={() => setActiveTemplate('table-tent')}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>Tarjeta de Mesa</span>
                <span style={{ fontSize: '0.65rem', background: '#F5B041', color: '#000', padding: '2px 6px', borderRadius: '4px', fontWeight: 700 }}>POPULAR</span>
              </div>
              <p style={{ fontSize: '0.8rem', color: '#a1a1aa', lineHeight: 1.3, marginTop: '0.25rem' }}>Doblar por la mitad y colocar sobre la mesa.</p>
            </div>
            <div className={`tmpl-card ${activeTemplate === 'stickers' ? 'active' : ''}`} onClick={() => setActiveTemplate('stickers')}>
              <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>Stickers Servilletero</span>
              <p style={{ fontSize: '0.8rem', color: '#a1a1aa', lineHeight: 1.3, marginTop: '0.25rem' }}>4 stickers cuadrados por hoja tamaño carta.</p>
            </div>
            <div className={`tmpl-card ${activeTemplate === 'poster' ? 'active' : ''}`} onClick={() => setActiveTemplate('poster')}>
              <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>Póster de Pared</span>
              <p style={{ fontSize: '0.8rem', color: '#a1a1aa', lineHeight: 1.3, marginTop: '0.25rem' }}>Grande y visible para paredes, puertas o ventanas.</p>
            </div>
          </div>

          <h3 style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.75rem', color: 'white' }}>Estilo de Impresión</h3>
          <div className="theme-toggle-row">
            <button className={`theme-btn ${theme === 'pizarra' ? 'active' : ''}`} onClick={() => setTheme('pizarra')}>🌙 Pizarra</button>
            <button className={`theme-btn ${theme === 'limpio' ? 'active' : ''}`} onClick={() => setTheme('limpio')}>☀️ Ahorra Tinta</button>
          </div>

          <button onClick={handlePrint} className="print-btn">
            <Printer size={20} /> Imprimir Diseño
          </button>
        </div>

        {/* Preview Area */}
        <div className="preview-wrapper cutting-mat">
          <div className="printable-area" style={{ width: '612px', height: '792px', background: bgColor, color: textColor, fontFamily: "'Outfit', sans-serif", position: 'relative', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
            
            {/* Ornamental border */}
            <div style={{ position: 'absolute', top: 15, bottom: 15, left: 15, right: 15, border: `1px solid ${borderColor}`, outline: `4px double ${borderColor}`, pointerEvents: 'none', zIndex: 5 }} />

            {activeTemplate === 'table-tent' && (
              <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                {/* Top half (inverted for folding) */}
                <div style={{ height: '50%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '2.5rem', transform: 'rotate(180deg)', borderBottom: `2px dashed ${brandColor}` }}>
                  <img src="/logo.svg" alt="Logo" style={{ height: 50, width: 50, objectFit: 'contain', marginBottom: '0.35rem' }} />
                  <h2 style={{ fontFamily: "'Cinzel', serif", fontWeight: 900, fontSize: '1.45rem', margin: '0 0 0.15rem 0', letterSpacing: '1px' }}>
                    Que <span style={{ color: brandColor }}>Gorditas</span>
                  </h2>
                  <div style={{ color: '#F5B041', fontSize: '1rem', letterSpacing: '2px', marginBottom: '0.5rem' }}>★★★★★</div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: '1.3rem', color: brandColor, margin: '0.25rem 0 0.5rem 0', lineHeight: 1.2 }}>
                    ¿Te gustaron tus gorditas?
                  </h3>
                  <div style={{ width: 125, height: 125, padding: 6, background: 'white', borderRadius: 12, border: `3px solid ${brandColor}`, display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '0.6rem', boxShadow: '0 8px 20px rgba(0,0,0,0.15)' }}>
                    <img src={QR_URL} alt="QR Code" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  </div>
                  <p style={{ fontSize: '0.78rem', fontWeight: 500, maxWidth: 250, color: mutedColor, lineHeight: 1.3 }}>Escanea con la cámara de tu celular y déjanos tu calificación.</p>
                </div>
                {/* Bottom half */}
                <div style={{ height: '50%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '2.5rem' }}>
                  <img src="/logo.svg" alt="Logo" style={{ height: 50, width: 50, objectFit: 'contain', marginBottom: '0.35rem' }} />
                  <h2 style={{ fontFamily: "'Cinzel', serif", fontWeight: 900, fontSize: '1.45rem', margin: '0 0 0.15rem 0', letterSpacing: '1px' }}>
                    Que <span style={{ color: brandColor }}>Gorditas</span>
                  </h2>
                  <div style={{ color: '#F5B041', fontSize: '1rem', letterSpacing: '2px', marginBottom: '0.5rem' }}>★★★★★</div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: '1.3rem', color: brandColor, margin: '0.25rem 0 0.5rem 0', lineHeight: 1.2 }}>
                    ¿Te gustaron tus gorditas?
                  </h3>
                  <div style={{ width: 125, height: 125, padding: 6, background: 'white', borderRadius: 12, border: `3px solid ${brandColor}`, display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '0.6rem', boxShadow: '0 8px 20px rgba(0,0,0,0.15)' }}>
                    <img src={QR_URL} alt="QR Code" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  </div>
                  <p style={{ fontSize: '0.78rem', fontWeight: 500, maxWidth: 250, color: mutedColor, lineHeight: 1.3 }}>Escanea con la cámara de tu celular y déjanos tu calificación.</p>
                </div>
              </div>
            )}

            {activeTemplate === 'stickers' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 32, padding: 45, height: '100%', alignContent: 'center', justifyItems: 'center' }}>
                {[1,2,3,4].map(i => (
                  <div key={i} style={{ width: 240, height: 240, borderRadius: 16, border: `2px dashed ${borderColor}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 15, textAlign: 'center', background: theme === 'pizarra' ? '#191921' : '#ffffff', position: 'relative' }}>
                    <div style={{ position: 'absolute', top: 5, bottom: 5, left: 5, right: 5, borderRadius: 12, border: `1px solid ${theme === 'pizarra' ? 'rgba(245,176,65,0.2)' : 'rgba(185,93,24,0.2)'}`, pointerEvents: 'none' }} />
                    <img src="/logo.svg" alt="Logo" style={{ height: 42, width: 42, objectFit: 'contain', marginBottom: 2 }} />
                    <h3 style={{ fontFamily: "'Cinzel', serif", fontWeight: 800, fontSize: '0.9rem', margin: 0, color: textColor }}>Que Gorditas</h3>
                    <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: '0.75rem', color: brandColor, margin: '1px 0 5px 0' }}>Califícanos</p>
                    <div style={{ width: 95, height: 95, padding: 4, background: 'white', borderRadius: 8, border: `2px solid ${borderColor}`, display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: 4 }}>
                      <img src={QR_URL} alt="QR" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </div>
                    <p style={{ fontSize: '0.65rem', fontWeight: 700, color: mutedColor, margin: 0 }}>Escanea y opina ★</p>
                  </div>
                ))}
              </div>
            )}

            {activeTemplate === 'poster' && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '4.5rem 3.5rem', textAlign: 'center', height: '100%' }}>
                <div style={{ marginTop: '1.5rem', zIndex: 10 }}>
                  <img src="/logo.svg" alt="Logo" style={{ height: 100, width: 100, objectFit: 'contain', marginBottom: '0.75rem' }} />
                  <h1 style={{ fontFamily: "'Cinzel', serif", fontWeight: 900, fontSize: '2.1rem', margin: 0, letterSpacing: '1px' }}>
                    Que <span style={{ color: brandColor }}>Gorditas</span> Centro
                  </h1>
                  <div style={{ color: '#F5B041', fontSize: '1.3rem', marginTop: '0.35rem', letterSpacing: '4px' }}>★★★★★</div>
                </div>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: '1.85rem', maxWidth: 480, lineHeight: 1.3, color: brandColor, zIndex: 10 }}>
                  Tu opinión es el ingrediente principal.
                </h2>
                <div style={{ width: 190, height: 190, padding: 8, background: 'white', borderRadius: 16, border: `4px solid ${borderColor}`, display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: '0 10px 25px rgba(0,0,0,0.2)', zIndex: 10 }}>
                  <img src={QR_URL} alt="QR Code" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
                <div style={{ zIndex: 10 }}>
                  <p style={{ fontSize: '1.1rem', fontWeight: 600, color: textColor, margin: '0 0 0.25rem 0' }}>Abre la cámara de tu celular y escanea</p>
                  <p style={{ fontSize: '0.85rem', color: mutedColor }}>que-gorditas-centro.vercel.app</p>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
