import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <div className="nav-logo">
          <span className="text-primary">Que</span> Gorditas
        </div>
        
        <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        <div className={`nav-links ${isOpen ? 'open' : ''}`}>
          <a href="#about" onClick={() => setIsOpen(false)}>Historia</a>
          <a href="#menu" onClick={() => setIsOpen(false)}>Menú</a>
          <a href="#reviews" onClick={() => setIsOpen(false)}>Reseñas</a>
          <a href="#calificanos" onClick={() => setIsOpen(false)}>Califícanos</a>
          <a href="#contact" className="text-primary" onClick={() => setIsOpen(false)}>Contacto</a>
        </div>
      </div>
    </nav>
  );
}
