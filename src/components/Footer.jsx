export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-primary)', marginBottom: '1rem' }}>Que Gorditas</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          <a href="#home" style={{ color: 'var(--text-secondary)', transition: '0.3s' }}>Inicio</a>
          <a href="#menu" style={{ color: 'var(--text-secondary)', transition: '0.3s' }}>Menú</a>
          <a href="#calificanos" style={{ color: 'var(--text-secondary)', transition: '0.3s' }}>Califícanos</a>
          <a href="#/qr" style={{ color: 'var(--color-primary)', fontWeight: 'bold', transition: '0.3s' }}>🖨️ Imprimir QR</a>
        </div>
        <p>&copy; {new Date().getFullYear()} Que Gorditas Centro. Todos los derechos reservados.</p>
        <p style={{ marginTop: '1rem', fontSize: '0.9rem' }}>Elaborado con amor en Delicias, Chihuahua.</p>
      </div>
    </footer>
  );
}
