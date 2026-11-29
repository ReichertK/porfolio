import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiGithub, FiLinkedin, FiMapPin } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { Container } from '../components/Layout/Container';
import { SEO } from '../seo';
import { config } from '../config';

const journey = [
  {
    year: '2022',
    title: 'Fundamentos full stack',
    text: 'HTML, CSS, JavaScript y prácticas con Angular, Bootstrap y .NET Core. Primera experiencia construyendo CRUD completos.',
  },
  {
    year: '2023',
    title: 'Interfaces y experiencias interactivas',
    text: 'Proyectos web, maquetado, consumo de APIs y versiones de Rick & Morty que evolucionaron desde ejercicios hasta un editor visual.',
  },
  {
    year: '2024',
    title: 'Sistemas de negocio',
    text: 'Construcción de soluciones con C#, .NET, Angular, SQL y reglas de proceso para entornos reales.',
  },
  {
    year: '2025',
    title: 'Arquitectura y modernización',
    text: 'Migración de sistemas, React moderno, autenticación, permisos y despliegue de aplicaciones mantenibles.',
  },
  {
    year: '2026',
    title: 'Producto, diseño y comunidad',
    text: 'Sitios institucionales, herramientas interactivas, demos dockerizadas y aplicaciones con React 19, TypeScript y Tailwind.',
  },
];

const challenges = [
  {
    number: '01',
    title: 'Convertir sistemas legados en producto',
    text: 'Conservo lógica probada, migro contraseñas gradualmente y separo datos reales de una demo pública.',
  },
  {
    number: '02',
    title: 'Hacer que cada permiso tenga sentido',
    text: 'Diseño RBAC granular, reglas de transición configurables y auditoría completa para sistemas internos.',
  },
  {
    number: '03',
    title: 'Llevar una interfaz a tiempo real',
    text: 'Combino SignalR, estados React, feedback inmediato y seguridad en backend sin sacrificar mantenibilidad.',
  },
];

export function Home() {
  return (
    <>
      <SEO />
      <main className="overflow-hidden">
        <section className="relative min-h-[calc(100vh-4rem)] flex items-center">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-32 right-[-10rem] h-[34rem] w-[34rem] rounded-full bg-emerald-400/10 blur-3xl" />
            <div className="absolute bottom-[-12rem] left-[-8rem] h-[30rem] w-[30rem] rounded-full bg-cyan-500/10 blur-3xl" />
            <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
          </div>

          <Container className="relative py-20">
            <div className="grid lg:grid-cols-[1fr_22rem] gap-14 items-center">
              <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-sm text-emerald-300 mb-7">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  Disponible para colaborar
                </div>
                <p className="text-lg text-slate-400 mb-3">Hola, soy</p>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-white">
                  Kevin
                  <span className="block text-emerald-400">Reichert.</span>
                </h1>
                <p className="mt-6 max-w-2xl text-xl md:text-2xl leading-relaxed text-slate-300">
                  Construyo sistemas completos con <strong className="text-white">.NET</strong>, <strong className="text-white">MySQL</strong> y <strong className="text-white">React</strong>. Me gustan las soluciones mantenibles: simples por fuera, sólidas por dentro.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/projects" className="btn-primary group">
                    {config.ctaText}
                    <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <a href={`mailto:${config.email}`} className="btn-secondary">
                    Hablemos
                  </a>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-5 text-sm text-slate-400">
                  <span className="inline-flex items-center gap-2"><FiMapPin className="text-emerald-400" /> Argentina</span>
                  <a href={config.social.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white"><FiGithub /> GitHub</a>
                  <a href={config.social.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white"><FiLinkedin /> LinkedIn</a>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }} className="relative mx-auto w-full max-w-sm">
                <div className="absolute inset-8 rounded-full bg-emerald-400/20 blur-3xl" />
                <div className="relative rounded-[2rem] border border-slate-700 bg-slate-900/80 p-3 shadow-2xl">
                  <img src={config.avatar} alt="Kevin Reichert" className="aspect-square w-full rounded-[1.55rem] object-cover" />
                  <div className="absolute -bottom-5 -right-5 rounded-2xl border border-slate-700 bg-slate-950 px-5 py-4 shadow-xl">
                    <p className="text-2xl font-bold text-emerald-400">27</p>
                    <p className="text-xs text-slate-400">repositorios</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        <section className="border-y border-slate-800/80 bg-slate-950/60">
          <Container className="grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-800">
            {[
              ['22', 'Repos públicos'],
              ['5', 'Repos privados'],
              ['6+', 'Años usando GitHub'],
              ['Full stack', 'Backend + Frontend'],
            ].map(([value, label]) => (
              <div key={label} className="py-7 px-4 text-center">
                <p className="text-xl md:text-2xl font-bold text-white">{value}</p>
                <p className="mt-1 text-xs md:text-sm text-slate-500">{label}</p>
              </div>
            ))}
          </Container>
        </section>

        <section className="py-24">
          <Container>
            <div className="grid lg:grid-cols-[0.75fr_1.25fr] gap-14">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-400">Cómo trabajo</p>
                <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">De la necesidad al producto.</h2>
                <p className="mt-6 text-lg leading-relaxed text-slate-400">
                  Me interesa entender el proceso antes de escribir código. Trabajo bien donde se cruzan la lógica de negocio, la experiencia de usuario y la operación técnica.
                </p>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  ['Comprender', 'El problema real, las personas implicadas y las restricciones que existen.'],
                  ['Diseñar', 'Una solución clara: datos, permisos, estados y una interfaz que no estorba.'],
                  ['Entregar', 'Código probado, documentación útil y despliegue reproducible.'],
                ].map(([title, text], index) => (
                  <div key={title} className="card p-6">
                    <span className="text-sm font-mono text-emerald-400">0{index + 1}</span>
                    <h3 className="mt-8 text-xl font-semibold text-white">{title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-400">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section className="py-24 border-y border-slate-800/70">
          <Container>
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-400">Trayectoria</p>
              <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">Aprendiendo construyendo.</h2>
            </div>
            <div className="mt-14 grid md:grid-cols-5 gap-px overflow-hidden rounded-2xl border border-slate-800 bg-slate-800">
              {journey.map((item) => (
                <article key={item.year} className="bg-slate-950 p-6 min-h-64">
                  <p className="text-sm font-mono text-emerald-400">{item.year}</p>
                  <h3 className="mt-7 text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{item.text}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="py-24">
          <Container>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-400">Retos que me motivan</p>
                <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">Complejidad útil.</h2>
              </div>
              <p className="max-w-md text-slate-400">Los proyectos que más disfruto son los que tienen una razón concreta de existir y resuelven una necesidad real.</p>
            </div>
            <div className="mt-12 grid md:grid-cols-3 gap-5">
              {challenges.map((item) => (
                <article key={item.number} className="card p-7 group">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-mono text-slate-500">{item.number}</span>
                    <span className="h-2 w-2 rounded-full bg-emerald-400 opacity-60 group-hover:opacity-100 group-hover:shadow-[0_0_18px_rgba(52,211,153,.8)]" />
                  </div>
                  <h3 className="mt-10 text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-4 leading-7 text-slate-400">{item.text}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="pb-24">
          <Container>
            <div className="relative overflow-hidden rounded-[2rem] border border-emerald-400/20 bg-gradient-to-br from-emerald-400/10 via-slate-900 to-cyan-500/10 p-8 md:p-12">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl" />
              <div className="relative grid md:grid-cols-[1fr_auto] items-center gap-8">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-400">Qué sigue</p>
                  <h2 className="mt-4 max-w-2xl text-3xl md:text-5xl font-bold text-white">¿Tenemos un problema interesante que resolver?</h2>
                  <p className="mt-5 max-w-2xl text-lg text-slate-400">Me interesa participar en productos donde pueda aportar código serio, aprender del equipo y dejar las cosas más simples que como las encontré.</p>
                </div>
                <a href={`mailto:${config.email}?subject=Conversamos sobre un proyecto`} className="btn-primary md:justify-self-end">
                  Iniciar conversación
                </a>
              </div>
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}
