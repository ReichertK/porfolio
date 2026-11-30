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

function CastleIllustration() {
  return (
    <svg
      className="castle-illustration"
      viewBox="0 0 640 430"
      role="img"
      aria-label="Ilustración de un castillo entre colinas al atardecer"
    >
      <defs>
        <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#e9c98d" />
          <stop offset="1" stopColor="#f4e7c9" />
        </linearGradient>
        <linearGradient id="hill" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#536451" />
          <stop offset="1" stopColor="#293c35" />
        </linearGradient>
      </defs>
      <rect width="640" height="430" fill="url(#sky)" />
      <circle cx="488" cy="98" r="44" fill="#f8efd9" opacity=".8" />
      <circle cx="488" cy="98" r="58" fill="none" stroke="#fff9e9" strokeOpacity=".35" />
      <path d="M0 235 Q145 145 298 238 T640 205 V430 H0Z" fill="#bfaa78" opacity=".5" />
      <path d="M0 280 Q160 185 317 278 T640 250 V430 H0Z" fill="url(#hill)" />
      <path d="M0 343 Q148 258 300 335 T640 317 V430 H0Z" fill="#263a34" />
      <g fill="#d9c59e" stroke="#4a5143" strokeWidth="5" strokeLinejoin="round">
        <path d="M236 266V172h42v-38l32 24 31-24v38h39v112Z" />
        <path d="M214 177h25v-49l20 15 19-15v49" />
        <path d="M354 177h25v-49l20 15 20-15v49" />
        <path d="M276 152V95l32-30 32 30v157h-64Z" />
        <path d="M268 96h18V65l22 16 22-16v31h18" />
      </g>
      <g fill="#614b35">
        <path d="M297 126h11v18h-11zM330 126h11v18h-11zM291 177h13v23h-13zM321 177h13v23h-13zM352 208h14v22h-14zM231 203h13v22h-13zM377 203h13v22h-13z" />
        <path d="M302 252v-37a10 10 0 0 1 20 0v37z" />
      </g>
      <g fill="#e1c98f" opacity=".9">
        <path d="M92 310l10-39 11 39zM116 321l14-57 14 57zM143 305l9-35 10 35zM518 296l12-48 12 48zM548 314l15-61 16 61zM580 299l10-40 12 40z" />
      </g>
      <path d="M55 384Q182 328 295 375T585 360" fill="none" stroke="#c7a86f" strokeWidth="3" strokeDasharray="4 10" opacity=".75" />
      <g fill="#f6ecd5">
        <circle cx="135" cy="105" r="3" /><circle cx="183" cy="73" r="2" /><circle cx="415" cy="158" r="2" />
        <path d="M119 157l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
      </g>
    </svg>
  );
}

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
          <div className="hero-grain" aria-hidden="true" />
          <Container className="relative">
            <div className="hero-layout">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65 }}
                className="hero-copy"
              >
                <p className="eyebrow"><span className="eyebrow-mark">✦</span> Un desarrollador, muchas historias por contar</p>
                <h1 className="hero-title">
                  Kevin
                  <span>Reichert</span>
                </h1>
                <Flourish className="title-flourish" />
                <p className="hero-role">Full Stack Developer <span>·</span> Constructor de ideas</p>
                <p className="hero-intro">
                  Creo herramientas digitales que ayudan a las personas a hacer mejor su trabajo. Ahora también me intriga crear experiencias donde la lógica se convierte en juego.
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
                <div className="art-caption"><span>CUADERNO DE VIAJE</span><span>◆</span><span>PORTAFOLIO</span></div>
                <div className="castle-frame">
                  <CastleIllustration />
                  <div className="portrait-medallion">
                    <img src={config.avatar} alt="Retrato de Kevin Reichert" />
                  </div>
                </div>
                <div className="art-footer">
                  <span>“Las buenas ideas también merecen un mundo propio.”</span>
                  <span className="art-signature">K.R.</span>
                </div>
                <div className="art-corner art-corner-top" aria-hidden="true">❧</div>
                <div className="art-corner art-corner-bottom" aria-hidden="true">❧</div>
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
