import { useState } from 'react';
import { ExternalLink } from 'lucide-react';

const GOOGLE_REVIEW_URL = 'https://search.google.com/local/writereview?placeid=ChIJRx43jLYV6xQRuYI6lyTcXC4';

export default function Calificanos() {
  const [step, setStep] = useState('rating');
  const [score, setScore] = useState(null);

  const handleScore = (val) => {
    setScore(val);
    if (val === 10) {
      setStep('redirect');
      // Auto-open Google review page after a short delay
      setTimeout(() => {
        window.open(GOOGLE_REVIEW_URL, '_blank');
      }, 1500);
    } else {
      setStep('feedback');
    }
  };

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    setStep('thanks');
  };

  const reset = () => {
    setStep('rating');
    setScore(null);
  };

  return (
    <section id="calificanos" className="container animate-fade-in delay-300" style={{ paddingBottom: '4rem' }}>
      <div className="glass" style={{ padding: '4rem 2rem', borderRadius: 'var(--border-radius-lg)', textAlign: 'center', background: 'linear-gradient(135deg, rgba(30,30,30,0.8), rgba(245,176,65,0.1))' }}>
        
        {step === 'rating' && (
          <>
            <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
              <span className="text-primary">Califícanos</span>
            </h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
              ¿Qué tan ricas estuvieron tus gorditas hoy? Califícanos del 1 al 10:
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.75rem', marginBottom: '1.5rem', maxWidth: '400px', margin: '0 auto 1.5rem' }}>
              {[1,2,3,4,5,6,7,8,9,10].map((num) => (
                <button
                  key={num}
                  onClick={() => handleScore(num)}
                  style={{
                    width: '100%',
                    aspectRatio: '1',
                    borderRadius: '12px',
                    fontSize: '1.3rem',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    border: num === 10 ? 'none' : '2px solid rgba(245,176,65,0.3)',
                    background: num === 10 ? 'var(--color-primary)' : 'rgba(255,255,255,0.05)',
                    color: num === 10 ? '#000' : 'white',
                    boxShadow: num === 10 ? '0 4px 15px rgba(245,176,65,0.4)' : 'none',
                  }}
                  onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.1)'; e.currentTarget.style.borderColor = 'var(--color-primary)'; }}
                  onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.borderColor = num === 10 ? 'transparent' : 'rgba(245,176,65,0.3)'; }}
                >
                  {num}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '400px', margin: '0 auto', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 'bold' }}>
              <span>Regular 😕</span>
              <span>¡Excelente! 🤩</span>
            </div>
          </>
        )}

        {step === 'feedback' && (
          <div className="animate-fade-in">
            <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>¡Queremos mejorar! 🛠️</h3>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
              Lamentamos que tu experiencia no haya sido de 10. Por favor, platícanos qué podemos hacer para mejorar nuestro servicio y comida:
            </p>
            <form onSubmit={handleFeedbackSubmit} style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'left' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)', fontWeight: '600' }}>¿Cómo podemos mejorar?</label>
              <textarea 
                required 
                placeholder="Tu opinión es muy importante para nosotros..." 
                style={{ width: '100%', minHeight: '120px', padding: '1rem', borderRadius: '12px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', marginBottom: '1.5rem', fontFamily: 'inherit', fontSize: '1rem', resize: 'vertical' }}
              />
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Enviar Sugerencia</button>
                <button type="button" onClick={reset} className="btn btn-outline">Atrás</button>
              </div>
            </form>
          </div>
        )}

        {step === 'thanks' && (
          <div className="animate-fade-in">
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🌮</div>
            <h3 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>¡Muchas gracias!</h3>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto' }}>
              Tu sugerencia ha sido enviada. Valoramos mucho tu tiempo y opinión para seguir siendo tu lugar favorito de gorditas.
            </p>
            <button type="button" onClick={reset} className="btn btn-outline" style={{ marginTop: '1rem' }}>Calificar de nuevo</button>
          </div>
        )}

        {step === 'redirect' && (
          <div className="animate-fade-in">
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
            <h3 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>¡Excelente! 10/10</h3>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', maxWidth: '600px', margin: '0 auto 1.5rem' }}>
              ¡Qué alegría saber que te encantaron nuestras gorditas! Te estamos redirigiendo a nuestra página de Google Maps para que puedas dejarnos tu reseña y estrellas.
            </p>
            <a 
              href={GOOGLE_REVIEW_URL}
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-primary"
              style={{ fontSize: '1.2rem', padding: '1rem 2.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}
            >
              Déjanos una calificación <ExternalLink size={20} />
            </a>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
              Si la página no se abrió automáticamente, <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary)', textDecoration: 'underline', fontWeight: 'bold' }}>haz clic aquí</a>.
            </p>
            <div style={{ marginTop: '1.5rem' }}>
              <button type="button" onClick={reset} className="btn btn-outline" style={{ border: 'none', color: 'var(--text-secondary)' }}>Volver</button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
