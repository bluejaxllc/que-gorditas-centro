import { useState } from 'react';

const categories = [
  { id: 'gorditas', label: '🫓 Gorditas', emoji: '🫓' },
  { id: 'burritos', label: '🌯 Burritos', emoji: '🌯' },
  { id: 'desayunos', label: '🍳 Desayunos', emoji: '🍳' },
  { id: 'antojitos', label: '🌮 Antojitos', emoji: '🌮' },
  { id: 'hamburguesas', label: '🍔 Hamburguesas', emoji: '🍔' },
  { id: 'bebidas', label: '🥤 Bebidas', emoji: '🥤' },
];

/*
  VERIFIED MENU DATA — Sources: Rappi (HIGH), RestaurantGuru (HIGH), Carta.menu (MEDIUM), Google Maps reviews
  Items marked with confidence levels. Only HIGH and MEDIUM items included.
  Gordita guisados may rotate daily.
*/
const menuData = {
  gorditas: {
    title: 'Las Clásicas Gorditas',
    subtitle: 'Masa de maíz prensada a mano, rellenas de los guisados más sabrosos de Chihuahua. Los guisados pueden variar según el día.',
    items: [
      { name: 'Deshebrada', desc: 'Carne de res finamente deshebrada con nuestro sazón especial de chile rojo.', img: '/gordita_deshebrada_1781721789969.png' },
      { name: 'Chicharrón Prensado', desc: 'Chicharrón prensado en salsa roja de la casa, una delicia crujiente.', img: '/gordita_chicharron_1781721800810.png' },
      { name: 'Frijolitos con Queso', desc: 'Frijoles refritos acompañados de queso asadero derretido.', img: '/gordita_frijoles_1781721813317.png' },
      { name: 'Pollo con Crema', desc: 'Pollo desmenuzado en crema con rajas de chile poblano.', img: '/gordita_pollo_1781721822992.png' },
      { name: 'Picadillo', desc: 'Carne molida guisada con papas, zanahoria y chiles serranos.', img: '/gordita_deshebrada_1781721789969.png' },
      { name: 'Machaca con Huevo', desc: 'Carne seca de res con huevo, cebolla, tomate y chile. El rey de Chihuahua.', img: '/gordita_chicharron_1781721800810.png', badge: 'POPULAR' },
      { name: 'Rajas con Queso', desc: 'Rajas de chile poblano con crema y queso asadero fundido.', img: '/gordita_frijoles_1781721813317.png' },
      { name: 'Asado de Puerco', desc: 'Puerco en salsa de chile colorado estilo Chihuahua, suave y con mucho sabor.', img: '/gordita_pollo_1781721822992.png' },
      { name: 'Chile Pasado', desc: 'Chile pasado rehidratado con queso, especialidad exclusiva de Chihuahua.', img: '/gordita_chicharron_1781721800810.png', badge: 'REGIONAL' },
      { name: 'A la Mexicana', desc: 'Guiso estilo mexicano con jitomate, cebolla y chile serrano.', img: '/gordita_deshebrada_1781721789969.png' },
      { name: 'Papas con Chorizo', desc: 'Papas con chorizo rojo casero, un clásico norteño lleno de sabor.', img: '/gordita_pollo_1781721822992.png' },
    ]
  },
  burritos: {
    title: 'Burritos Estilo Chihuahua',
    subtitle: 'Tortilla de harina grande con generosas porciones de guisado, frijoles y queso.',
    items: [
      { name: 'Burrito de Deshebrada', desc: 'Carne deshebrada con frijoles, queso y salsa roja envuelta en tortilla de harina.', img: '/burrito_bistec_1781721833729.png' },
      { name: 'Burrito de Chicharrón', desc: 'Chicharrón prensado con frijoles y queso en tortilla grande.', img: '/burrito_bistec_1781721833729.png' },
      { name: 'Burrito de Pollo', desc: 'Pollo desmenuzado con rajas y crema envuelto en tortilla de harina.', img: '/burrito_bistec_1781721833729.png' },
      { name: 'Burrito de Machaca', desc: 'Machaca norteña con huevo, cebolla y chile envuelta en tortilla de harina.', img: '/burrito_bistec_1781721833729.png' },
      { name: 'Burrito Montado', desc: 'Burrito bañado en salsa roja o verde con queso asadero gratinado. ¡La estrella!', img: '/burrito_bistec_1781721833729.png', badge: 'FAVORITO' },
    ]
  },
  desayunos: {
    title: 'Desayunos',
    subtitle: 'Empieza tu mañana con los sabores auténticos del norte. Servidos a partir de las 8:00 AM.',
    items: [
      { name: 'Huevos Rancheros', desc: 'Huevos estrellados sobre tortilla bañados en salsa ranchera, acompañados de frijoles.', img: '/huevos_rancheros.png' },
      { name: 'Huevos con Machaca', desc: 'Carne seca de res revuelta con huevo, cebolla, tomate y chile verde.', img: '/huevos_machaca.png', badge: 'POPULAR' },
      { name: 'Huevos a la Mexicana', desc: 'Huevos revueltos con jitomate, cebolla y chile serrano.', img: '/huevos_rancheros.png' },
      { name: 'Huevos con Chorizo', desc: 'Huevos revueltos con chorizo rojo casero, servidos con tortillas.', img: '/huevos_machaca.png' },
      { name: 'Huevos con Jamón', desc: 'Huevos revueltos con jamón, acompañados de frijoles y tortillas.', img: '/huevos_rancheros.png' },
      { name: 'Molletes', desc: 'Bolillo abierto con frijoles, queso gratinado y pico de gallo.', img: '/molletes.png' },
      { name: 'Hot Cakes', desc: 'Stack de hot cakes esponjosos con miel de maple y mantequilla.', img: '/hotcakes.png' },
      { name: 'Pan Francés', desc: 'Porción de 3 piezas doradas con canela y miel. Perfecto con café.', img: '/hotcakes.png' },
      { name: 'Chilaquiles', desc: 'Totopos bañados en salsa roja o verde con crema, queso y cebolla.', img: '/chilaquiles.png' },
      { name: 'Enchiladas Montadas', desc: 'Enchiladas rojas coronadas con huevos estrellados, crema y queso.', img: '/enchiladas_montadas.png', badge: 'ESPECIAL' },
      { name: 'Omelette', desc: 'Omelette de huevo relleno con guisado a elegir, servido con guarniciones.', img: '/huevos_machaca.png' },
    ]
  },
  antojitos: {
    title: 'Antojitos Mexicanos',
    subtitle: 'Los clásicos de siempre: flautas, sopes, enchiladas y más.',
    items: [
      { name: 'Flautas Doradas', desc: 'Tortillas de maíz rellenas y fritas, cubiertas de crema, lechuga, queso y salsa.', img: '/flautas.png' },
      { name: 'Sopes', desc: 'Base gruesa de masa con frijoles, carne, lechuga, crema y queso fresco.', img: '/sopes.png' },
      { name: 'Huaraches', desc: 'Masa ovalada gruesa con frijoles, carne, salsa, queso y crema.', img: '/huarache.png' },
      { name: 'Enchiladas Rojas', desc: 'Tortillas rellenas de pollo bañadas en salsa roja con crema y queso.', img: '/enchiladas_rojas.png' },
      { name: 'Tacos Dorados', desc: 'Tacos de pollo o res fritos y crujientes con guarniciones frescas.', img: '/tacos_dorados.png' },
    ]
  },
  hamburguesas: {
    title: 'Hamburguesas',
    subtitle: 'Jugosas hamburguesas con carne a la parrilla y papas crujientes.',
    items: [
      { name: 'Hamburguesa Clásica', desc: 'Carne de res a la parrilla con lechuga, jitomate, cebolla y jalapeño.', img: '/hamburguesa.png' },
      { name: 'Hamburguesa con Queso', desc: 'Queso americano derretido sobre carne jugosa con guarniciones frescas.', img: '/hamburguesa.png' },
      { name: 'Combo Hamburguesa', desc: 'Hamburguesa clásica + papas a la francesa + refresco. ¡El mejor valor!', img: '/hamburguesa.png', badge: 'COMBO' },
    ]
  },
  bebidas: {
    title: 'Bebidas',
    subtitle: 'Refréscate con nuestras malteadas, licuados y aguas frescas.',
    items: [
      { name: 'Malteada de Chocolate', desc: 'Cremosa malteada de chocolate con helado, famosas por ser bien espesas.', img: '/malteada.png', badge: 'POPULAR' },
      { name: 'Malteada de Fresa', desc: 'Malteada refrescante de fresa natural con helado.', img: '/malteada.png' },
      { name: 'Malteada de Vainilla', desc: 'Clásica malteada de vainilla cremosa con helado.', img: '/malteada.png' },
      { name: 'Licuado de Fresa', desc: 'Fresa natural licuada con leche, ligero y refrescante.', img: '/licuado_fresa.png' },
      { name: 'Licuado de Plátano', desc: 'Plátano fresco con leche, azúcar y hielo. Energía natural.', img: '/licuado_fresa.png' },
      { name: 'Jugo de Naranja', desc: 'Jugo de naranja natural recién exprimido.', img: '/licuado_fresa.png' },
      { name: 'Agua de Horchata', desc: 'Agua fresca tradicional de arroz con canela y vainilla.', img: '/horchata.png' },
      { name: 'Agua de Jamaica', desc: 'Refrescante agua de flor de jamaica, dulce y ácida a la vez.', img: '/jamaica.png' },
      { name: 'Café de Olla', desc: 'Café preparado con piloncillo, canela y un toque de anís.', img: '/cafe_olla.png' },
    ]
  }
};

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('gorditas');
  const data = menuData[activeCategory];

  return (
    <section id="menu" className="container animate-fade-in delay-200">
      <h2 className="section-title">Nuestro <span className="text-primary">Menú</span></h2>
      
      {/* Category Selectors */}
      <div className="menu-selector" style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            style={{
              padding: '0.65rem 1.25rem',
              borderRadius: '50px',
              border: activeCategory === cat.id ? 'none' : '1px solid rgba(255,255,255,0.12)',
              background: activeCategory === cat.id ? 'var(--color-primary)' : 'rgba(255,255,255,0.05)',
              color: activeCategory === cat.id ? '#000' : 'var(--text-secondary)',
              fontFamily: 'var(--font-heading)',
              fontWeight: activeCategory === cat.id ? 700 : 500,
              fontSize: '0.95rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: activeCategory === cat.id ? '0 4px 15px rgba(245,176,65,0.35)' : 'none',
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Category Header */}
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <h3 style={{ fontSize: '2rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{data.title}</h3>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem' }}>{data.subtitle}</p>
      </div>
      
      {/* Menu Grid */}
      <div className="menu-grid">
        {data.items.map((item, idx) => (
          <div key={`${activeCategory}-${idx}`} className="menu-card glass" style={{ position: 'relative' }}>
            {item.badge && (
              <span style={{
                position: 'absolute', top: 12, right: 12, zIndex: 10,
                background: 'var(--color-primary)', color: '#000',
                padding: '3px 10px', borderRadius: '20px',
                fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.5px',
                fontFamily: 'var(--font-heading)',
              }}>{item.badge}</span>
            )}
            <img src={item.img} alt={item.name} loading="lazy" />
            <div className="menu-card-content">
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Price disclaimer */}
      <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '2rem', opacity: 0.7 }}>
        * Precios sujetos a cambio sin previo aviso. Preguntar en mostrador por precios y guisados del día.
      </p>
    </section>
  );
}
