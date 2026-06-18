import { ChefHat } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="container animate-fade-in delay-100">
      <div className="glass about-content">
        <div className="about-text">
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>Nuestra <span className="text-primary">Historia</span></h2>
          <p style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
            En Que Gorditas Centro, nos enorgullecemos de ser la cocina de barrio por excelencia en Ciudad Delicias. 
            Nuestra masa es prensada a mano todos los días, garantizando esa textura suave y sabor auténtico que te hace sentir como en casa.
          </p>
          <p style={{ color: 'var(--text-secondary)' }}>
            Nuestros guisos son preparados a fuego lento, desde nuestra famosa deshebrada hasta el tradicional chicharrón, 
            conservando las recetas que han pasado de generación en generación.
          </p>
        </div>
        <div className="about-icon">
          <div className="about-icon-circle">
            <ChefHat size={100} color="#000" />
          </div>
        </div>
      </div>
    </section>
  );
}
