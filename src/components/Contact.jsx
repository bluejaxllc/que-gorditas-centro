import { MapPin, Clock, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="container animate-fade-in delay-300" style={{ paddingBottom: '8rem' }}>
      <h2 className="section-title">Ven a <span className="text-primary">Visitarnos</span></h2>
      <div className="contact-wrapper">
        <div className="glass" style={{ padding: '3rem', borderRadius: 'var(--border-radius-lg)' }}>
          <div className="contact-info">
            <h3>Información de Contacto</h3>
            <div className="contact-item">
              <MapPin className="text-primary" size={24} />
              <div>
                <strong style={{ color: 'var(--text-primary)' }}>Ubicación</strong>
                <p>Av. Río San Pedro Nte. 301C, Nte 2<br/>Centro, 33000 Delicias, Chih.</p>
              </div>
            </div>
            <div className="contact-item">
              <Clock className="text-primary" size={24} />
              <div>
                <strong style={{ color: 'var(--text-primary)' }}>Horario</strong>
                <p>Abierto todos los días: 8:00 AM en adelante</p>
              </div>
            </div>
            <div className="contact-item">
              <Phone className="text-primary" size={24} />
              <div>
                <strong style={{ color: 'var(--text-primary)' }}>Llámanos</strong>
                <p><a href="tel:6394746539" style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>639-474-6539</a></p>
              </div>
            </div>
          </div>
        </div>
        <div className="glass" style={{ borderRadius: 'var(--border-radius-lg)', overflow: 'hidden', minHeight: '400px' }}>
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3515.09!2d-105.4736438!3d28.1956819!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86eb15b68c371e47%3A0x2e5cdc24973a82b9!2sQue%20Gorditas%20Centro!5e0!3m2!1ses!2smx!4v1718506821000!5m2!1ses!2smx" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Mapa de ubicación de Que Gorditas Centro"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
