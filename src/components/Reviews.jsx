import { Star } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    { name: 'Carlos R.', comment: 'El mejor sazón del centro de Delicias. Las gorditas de deshebrada son otro nivel, totalmente recomendadas.', rating: 5 },
    { name: 'Ana M.', comment: 'Excelente servicio rápido y muy amables. Siempre vengo en mi hora de comida, se siente como comer en casa.', rating: 5 },
    { name: 'Luis G.', comment: 'La masa es perfecta, no se rompe y tiene ese sabor tradicional. Muy buen precio y la salsa está en su punto.', rating: 5 },
  ];

  return (
    <section id="reviews" className="container animate-fade-in delay-300">
      <h2 className="section-title">Lo Que Dicen <span className="text-primary">Nuestros Clientes</span></h2>
      <div className="reviews-grid">
        {reviews.map((review, idx) => (
          <div key={idx} className="review-card glass">
            <div className="stars">
              {[...Array(review.rating)].map((_, i) => (
                <Star key={i} size={20} fill="var(--color-primary)" />
              ))}
            </div>
            <p style={{ fontStyle: 'italic', marginBottom: '1.5rem' }}>"{review.comment}"</p>
            <h4 style={{ color: 'var(--color-primary)' }}>— {review.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}
