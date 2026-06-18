import { ArrowRight, Utensils } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero animate-fade-in" id="home">
      <div className="container">
        <div className="hero-content glass" style={{ padding: '3rem', borderRadius: 'var(--border-radius-lg)' }}>
          <h1 className="gradient-text">Auténticas Gorditas de Masa Hechas a Mano</h1>
          <p>
            Descubre el verdadero sabor de Chihuahua. Tradición familiar, 
            ingredientes frescos y el sazón inigualable que nos distingue en el centro de Delicias.
          </p>
          <div className="hero-buttons">
            <a href="#menu" className="btn btn-primary">
              <Utensils size={20} /> Ver Menú
            </a>
            <a href="#contact" className="btn btn-outline">
              Cómo Llegar <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
