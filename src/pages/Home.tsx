import React from 'react';
import { motion } from 'framer-motion';
import {
  FiArrowDown,
  FiArrowRight,
  FiGithub,
  FiLinkedin,
  FiMapPin,
} from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { Container } from '../components/Layout/Container';
import { SEO } from '../seo';
import { config } from '../config';

const journey = [
  {
    date: 'Primeros pasos',
    title: 'Aprender haciendo',
    text: 'Primeros sitios, maquetado y proyectos para entender cómo se conectan la interfaz, el código y los datos.',
    mark: 'I',
  },
  {
    date: 'Siguiente etapa',
    title: 'Sistemas para personas',
    text: 'Aplicaciones de negocio con reglas, permisos y flujos reales. Del modelo de datos a la experiencia diaria.',
    mark: 'II',
  },
  {
    date: 'Próximo capítulo',
    title: 'Construir mundos',
    text: 'Productos web más completos y una nueva curiosidad: llevar la lógica de software a experiencias interactivas y videojuegos.',
    mark: 'III',
  },
];

const capabilities = [
  {
    title: 'Sistemas con propósito',
    text: 'APIs, permisos y procesos de negocio pensados para resolver necesidades concretas.',
    icon: '✳',
  },
  {
    title: 'Experiencias web',
    text: 'Interfaces React responsive, accesibles y conectadas a servicios reales.',
    icon: '❋',
  },
  {
    title: 'Curiosidad por jugar',
    text: 'Exploro cómo convertir reglas, personajes e interacción en pequeños mundos jugables.',
    icon: '✧',
  },
];

function Flourish({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 24" aria-hidden="true">
      <path d="M2 12h42m32 0h42M52 12c4-8 12-8 16 0-4 8-12 8-16 0zm8-8v16" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="60" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}

export function Home() {
  return (
    <>
      <SEO />
      <main className="chronicle">
        <section className="chronicle-hero">
          <Container className="relative">
            <div className="hero-layout">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65 }}
                className="hero-copy"
              >
                <p className="eyebrow">Desarrollo de producto digital</p>
                <h1 className="hero-title">
                  Kevin
                  <span>Reichert</span>
                </h1>
                <Flourish className="title-flourish" />
                <p className="hero-role">Full Stack Developer</p>
                <p className="hero-intro">
                  Desarrollo aplicaciones que conectan personas, procesos y datos: desde APIs y bases de datos hasta interfaces claras y rápidas.
                </p>
                <div className="hero-actions">
                  <Link to="/projects" className="btn-primary">
                    Explorar proyectos <FiArrowRight aria-hidden="true" />
                  </Link>
                  <Link to="/contact" className="btn-secondary">Conversemos</Link>
                </div>
                <div className="hero-links">
                  <span><FiMapPin aria-hidden="true" /> Trabajo remoto</span>
                  <a href={config.social.github} target="_blank" rel="noreferrer"><FiGithub aria-hidden="true" /> GitHub</a>
                  <a href={config.social.linkedin} target="_blank" rel="noreferrer"><FiLinkedin aria-hidden="true" /> LinkedIn</a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.12 }}
                className="hero-art"
              >
                <div className="portrait-frame">
                  <img className="hero-portrait" src={config.avatar} alt="Retrato de Kevin Reichert" />
                  <span className="portrait-caption">Desarrollo con propósito</span>
                </div>
              </motion.div>
            </div>
            <a href="#capitulo-uno" className="scroll-cue">
              <span>Seguir el camino</span><FiArrowDown aria-hidden="true" />
            </a>
          </Container>
        </section>

        <section className="chapter-strip" aria-label="Áreas de interés">
          <Container className="chapter-strip-inner">
            <div><span className="strip-icon">✳</span><span>Sistemas útiles</span></div>
            <div><span className="strip-icon">❋</span><span>Experiencias web</span></div>
            <div><span className="strip-icon">✧</span><span>Nuevos mundos por explorar</span></div>
          </Container>
        </section>

        <section id="capitulo-uno" className="chronicle-section">
          <Container>
            <div className="section-heading">
              <p className="eyebrow"><span className="eyebrow-mark">I</span> Oficio y curiosidad</p>
              <h2>Un pie en la ingeniería.<br /><em>Otro en la imaginación.</em></h2>
              <Flourish className="section-flourish" />
            </div>
            <div className="capability-grid">
              {capabilities.map((item, index) => (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ delay: index * 0.08 }}
                  className="capability-card"
                >
                  <span className="capability-icon" aria-hidden="true">{item.icon}</span>
                  <span className="capability-number">0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </motion.article>
              ))}
            </div>
          </Container>
        </section>

        <section className="journey-section">
          <Container>
            <div className="journey-intro">
              <div>
                <p className="eyebrow"><span className="eyebrow-mark">II</span> El camino recorrido</p>
                <h2>Aprender.<br /><em>Construir. Imaginar.</em></h2>
              </div>
              <p>Mi recorrido empezó creando páginas y fue creciendo hacia sistemas completos. La siguiente página todavía se está escribiendo.</p>
            </div>
            <div className="journey-path">
              {journey.map((item, index) => (
                <motion.article
                  key={item.mark}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: index * 0.1 }}
                  className="journey-item"
                >
                  <div className="journey-marker"><span>{item.mark}</span></div>
                  <p className="journey-date">{item.date}</p>
                  <h3>{item.title}</h3>
                  <p className="journey-text">{item.text}</p>
                </motion.article>
              ))}
            </div>
          </Container>
        </section>

        <section className="next-chapter">
          <Container>
            <div className="next-chapter-card">
              <div className="next-ornament" aria-hidden="true">✧</div>
              <div className="next-copy">
                <p className="eyebrow"><span className="eyebrow-mark">III</span> Próximo capítulo</p>
                <h2>Del código a <em>mundos jugables.</em></h2>
                <p>
                  Quiero acercarme al desarrollo de videojuegos: explorar cómo se diseñan mecánicas, personajes e interacciones, y llevar mi experiencia creando software a prototipos jugables.
                </p>
                <div className="next-tags">
                  <span>Mecánicas</span><span>Narrativa</span><span>Prototipos</span><span>Game design</span>
                </div>
                <Link to="/projects" className="text-link">Ver lo que estoy construyendo <FiArrowRight aria-hidden="true" /></Link>
              </div>
              <div className="next-art" aria-hidden="true">
                <div className="moon" />
                <div className="mountain mountain-back" />
                <div className="mountain mountain-front" />
                <div className="little-castle"><span /><i /><b /></div>
                <div className="path-glow" />
              </div>
            </div>
          </Container>
        </section>

        <section className="closing-section">
          <Container>
            <Flourish className="closing-flourish" />
            <p className="eyebrow">Toda buena aventura empieza con una conversación</p>
            <h2>¿Qué podemos <em>crear juntos?</em></h2>
            <Link to="/contact" className="btn-primary">Hablemos <FiArrowRight aria-hidden="true" /></Link>
          </Container>
        </section>
      </main>
    </>
  );
}
