import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Reviews from './components/Reviews';
import Calificanos from './components/Calificanos';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Memorabilia from './components/Memorabilia';

function App() {
  const [route, setRoute] = useState(window.location.hash);

  useEffect(() => {
    const onHashChange = () => setRoute(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // If hash is #/qr, render the Memorabilia dashboard standalone
  if (route === '#/qr') {
    return <Memorabilia />;
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Reviews />
        <Calificanos />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
