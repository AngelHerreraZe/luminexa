import React from "react";

const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

export default function App() {
  return (
    <div className="app">
      <header className="topbar">
        <div className="container topbar-content">
          <div className="brand">
            <span className="brand-mark">LX</span>
            <span className="brand-name">Luminexa Digital</span>
          </div>
          <nav className="nav">
            <button onClick={() => scrollToId("home")}>Inicio</button>
            <button onClick={() => scrollToId("services")}>Servicios</button>
            <button onClick={() => scrollToId("portfolio")}>Portafolio</button>
            <button onClick={() => scrollToId("analytics")}>Analytics</button>
            <button onClick={() => scrollToId("contact")}>Contacto</button>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section id="home" className="section hero">
          <div className="container hero-grid">
            <div className="hero-text">
              <h1>Experiencias inmersivas que convierten usuarios en fans.</h1>
              <p>
                Luminexa Digital diseña campañas interactivas, realidad virtual
                y narrativas gamificadas para marcas que quieren destacar en
                cada pantalla.
              </p>
              <div className="hero-cta">
                <button className="btn-primary" onClick={() => scrollToId("contact")}>
                  Solicitar demo
                </button>
                <button className="btn-outline" onClick={() => scrollToId("services")}>
                  Ver servicios
                </button>
              </div>
            </div>

            <div className="hero-images">
              <picture>
                <source srcSet="../images/hero-main.jpg" type="image/jpg" />
                <img
                  src="../images/hero-main.jpg"
                  alt="Persona usando el móvil con elementos digitales"
                  className="hero-main-image"
                />
              </picture>

              <picture>
                <source srcSet="../images/hero-bg.jpg" type="image/jpg" />
                <img
                  src="../images/hero-bg.jpg"
                  alt="Fondo abstracto morado"
                  className="hero-bg-image"
                />
              </picture>
            </div>
          </div>
        </section>

        {/* SERVICIOS */}
        <section id="services" className="section">
          <div className="container">
            <h2>Servicios principales</h2>
            <p className="section-intro">
              Diseñamos experiencias interactivas alineadas con los objetivos
              comerciales de tu marca.
            </p>

            <div className="cards-grid">
              <article className="card">
                <picture>
                  <source srcSet="../images/service-ar.jpg" type="image/jpg" />
                  <img
                    src="../images/service-ar.jpg"
                    alt="Persona usando visor de realidad virtual"
                  />
                </picture>
                <h3>AR-Connect</h3>
                <p>
                  Activaciones de realidad aumentada y virtual que conectan tu
                  producto con experiencias memorables.
                </p>
              </article>

              <article className="card">
                <picture>
                  <source
                    srcSet="../images/service-metaverse.jpg"
                    type="image/jpg"
                  />
                  <img
                    src="../images/service-metaverse.jpg"
                    alt="Persona interactuando en entorno metaverso"
                  />
                </picture>
                <h3>AdVentura</h3>
                <p>
                  Campañas narrativas dentro del metaverso, diseñadas para
                  lanzar productos y generar engagement profundo.
                </p>
              </article>

              <article className="card">
                <picture>
                  <source
                    srcSet="../images/service-social.jpg"
                    type="image/jpg"
                  />
                  <img
                    src="../images/service-social.jpg"
                    alt="Ilustración de megáfono y redes sociales"
                  />
                </picture>
                <h3>SocialChallenges</h3>
                <p>
                  Retos interactivos y campañas virales en redes sociales para
                  amplificar tu mensaje orgánicamente.
                </p>
              </article>

              <article className="card">
                <picture>
                  <source
                    srcSet="../images/service-story.jpg"
                    type="image/jpg"
                  />
                  <img
                    src="../images/service-story.jpg"
                    alt="Instalación inmersiva de luces"
                  />
                </picture>
                <h3>StoryQuests</h3>
                <p>
                  Experiencias inmersivas basadas en historias que combinan
                  espacio físico y digital.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* PORTAFOLIO */}
        <section id="portfolio" className="section section-alt">
          <div className="container portfolio-grid">
            <div>
              <h2>Portafolio seleccionado</h2>
              <p className="section-intro">
                Landing pages, journeys interactivos y micrositios optimizados
                para conversión y performance.
              </p>
              <ul className="bullet-list">
                <li>Micrositios interactivos para lanzamientos de producto.</li>
                <li>Campañas inmersivas B2C y B2B.</li>
                <li>Integración con CRM y analítica avanzada.</li>
              </ul>
            </div>
            <div className="portfolio-image">
              <picture>
                <source
                  srcSet="../images/portfolio-mockup.jpg"
                  type="image/jpg"
                />
                <img
                  src="../images/portfolio-mockup.jpg"
                  alt="Mockups de sitios web"
                />
              </picture>
            </div>
          </div>
        </section>

        {/* EQUIPO */}
        <section id="team" className="section">
          <div className="container team-grid">
            <div>
              <h2>Equipo estratégico y creativo</h2>
              <p className="section-intro">
                Combinamos diseño de experiencia, estrategia de marketing y
                análisis de datos para construir campañas completas.
              </p>
              <ul className="bullet-list">
                <li>UX / UI Designers especializados en experiencias inmersivas.</li>
                <li>Creativos de contenido para historias interactivas.</li>
                <li>Analistas de datos enfocados en resultados de negocio.</li>
              </ul>
            </div>
            <div className="team-image">
              <picture>
                <source srcSet="../images/team-meeting.jpg" type="image/jpg" />
                <img
                  src="../images/team-meeting.jpg"
                  alt="Equipo reunido frente a laptops"
                />
              </picture>
            </div>
          </div>
        </section>

        {/* ANALYTICS */}
        <section id="analytics" className="section section-alt">
          <div className="container analytics-grid">
            <div className="analytics-image">
              <picture>
                <source
                  srcSet="../images/analytics-dashboard.jpg"
                  type="image/jpg"
                />
                <img
                  src="../images/analytics-dashboard.jpg"
                  alt="Persona analizando dashboards y métricas"
                />
              </picture>
            </div>
            <div>
              <h2>Analytics y optimización continua</h2>
              <p className="section-intro">
                Cada interacción cuenta. Medimos, iteramos y optimizamos en
                tiempo real para maximizar el retorno de inversión.
              </p>
              <ul className="bullet-list">
                <li>Dashboards personalizados de rendimiento.</li>
                <li>Eventos clave configurados para campañas inmersivas.</li>
                <li>Reportes claros para tus equipos de marketing y ventas.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contact" className="section contact">
          <div className="container contact-grid">
            <div>
              <h2>Hablemos de tu próxima experiencia</h2>
              <p className="section-intro">
                Cuéntanos sobre tu marca, tu objetivo y el tipo de experiencia
                que quieres construir.
              </p>
              <form
                className="contact-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Gracias, nos pondremos en contacto contigo.");
                }}
              >
                <input type="text" name="name" placeholder="Nombre" required />
                <input
                  type="email"
                  name="email"
                  placeholder="Correo electrónico"
                  required
                />
                <input
                  type="text"
                  name="company"
                  placeholder="Empresa / Marca"
                />
                <textarea
                  name="message"
                  rows="4"
                  placeholder="¿Qué tipo de campaña quieres crear?"
                />
                <button className="btn-primary" type="submit">
                  Enviar
                </button>
              </form>
            </div>

            <div className="contact-image">
              <picture>
                <source
                  srcSet="../images/contact-laptop.jpg"
                  type="image/jpg"
                />
                <img
                  src="../images/contact-laptop.jpg"
                  alt="Persona trabajando en laptop con iconos digitales"
                />
              </picture>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <span>© {new Date().getFullYear()} Luminexa Digital</span>
          <span>Experiencias inmersivas para marcas que quieren destacar.</span>
        </div>
      </footer>
    </div>
  );
}
