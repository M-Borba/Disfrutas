export default function Home() {
  return (
    <div className="page-shell">
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Ir al inicio de Disfrutas">
          <span className="brand-mark">
            <img src="/DisfrutasLogo.png" alt="Logo de Disfrutas" />
          </span>
          <span className="brand-copy">
            <strong>Disfrutas</strong>
            <span>Frutería local en Montevideo</span>
          </span>
        </a>

        <a className="header-link" href="https://wa.me/59896378419" target="_blank" rel="noreferrer">
          Pedir por WhatsApp
        </a>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow">Fresco, cercano, simple</p>
            <h1>Frutas y verduras frescas para tu día a día.</h1>
            <p className="lead">
              Disfrutas: tu frutería de confianza con frutas y verduras frescas para una vida saludable.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="https://wa.me/59896378419" target="_blank" rel="noreferrer">
                Escribir por WhatsApp
              </a>
              <a className="button button-secondary" href="https://share.google/w5mEOIpqN3Te5X0hx" target="_blank" rel="noreferrer">
                Cómo llegar
              </a>
            </div>

            <ul className="hero-meta" aria-label="Datos principales">
              <li>Av. Sarmiento 2248, Montevideo</li>
              <li>Lunes a viernes: 10:30 a 20:00</li>
              <li>Sábado: 10:30 a 16:00</li>
            </ul>
          </div>

        </section>

        <section className="info-strip" aria-label="Motivos para elegir Disfrutas">
          <p>Producto fresco</p>
          <p>Atención cercana</p>
          <p>Pedido rápido por WhatsApp</p>
        </section>

        {/* <section className="content-block">
          <div className="content-copy">
            <p className="section-label">Lo esencial</p>
            <h2>Un MVP pensado para convertir sin vueltas.</h2>
            <p>
              Esta página muestra lo mínimo y necesario para empezar: quiénes somos, cómo contactarnos,
              dónde encontrarnos y una muestra real del local.
            </p>
          </div>

          <div className="content-grid">
            <article>
              <h3>Pedido directo</h3>
              <p>El canal principal es WhatsApp para que el cliente consulte o haga su pedido enseguida.</p>
            </article>
            <article>
              <h3>Ubicación clara</h3>
              <p>La dirección y el mapa quedan visibles para encontrar el local sin fricción.</p>
            </article>
            <article>
              <h3>Horarios simples</h3>
              <p>Información concreta, breve y fácil de escanear desde el celular.</p>
            </article>
          </div>
        </section> */}

        <section className="gallery-section">
          <div className="gallery-copy">
            <p className="section-label">Galería</p>
            <h2>Fotos reales para que el local hable por sí mismo.</h2>
          </div>

          <div className="gallery-grid">
            <img src="/disfrutasGallery1.webp" alt="Frutas y verduras frescas en Disfrutas" />
            <img src="/disfrutasGallery2.webp" alt="Productos frescos disponibles en Disfrutas" />
            <img src="/disfrutasGallery3.webp" alt="Interior de Disfrutas con productos frescos" />
            <img src="/disfrutasGallery4.webp" alt="Vista del local Disfrutas" />
          </div>
        </section>

        <section className="contact-section" id="contacto">
          <div className="contact-card">
            <p className="section-label">Contacto</p>
            <h2>Pasate por el local o escribinos hoy.</h2>
            <p>Teléfono / WhatsApp: <a href="tel:+59896378419">096 378 419</a></p>
            <p>Dirección: Av. Sarmiento 2248, 11300 Montevideo</p>

            <div className="hours">
              <h3>Horarios</h3>
              <p>Lunes a viernes: 10:30 AM a 8:00 PM</p>
              <p>Sábado: 10:30 AM a 4:00 PM</p>
              <p>Domingo: cerrado</p>
            </div>

            <a className="button button-primary" href="https://wa.me/59896378419" target="_blank" rel="noreferrer">
              Abrir WhatsApp
            </a>
          </div>

          <div className="map-frame">
            <iframe
              title="Mapa de Disfrutas"
              src="https://www.google.com/maps?q=Av.%20Sarmiento%202248%2C%20Montevideo&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </section>
      </main>
    </div>
  )
}
