import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Container } from '../components/Layout/Container';
import { SectionTitle } from '../components/SectionTitle';
import { ProjectCard } from '../components/ProjectCard';
import { Filters } from '../components/Filters';
import { useGithubData } from '../hooks/useGithubData';
import { debounce } from '../utils/format';
import { SEO } from '../seo';

export function Projects() {
  const { repos, languages, loading, error } = useGithubData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('');

  // Debounced search to avoid excessive filtering
  const debouncedSetSearchTerm = useMemo(
    () => debounce((term: string) => setSearchTerm(term), 300),
    []
  );

  // Filter repositories based on search and language
  const filteredRepos = useMemo(() => {
    return repos.filter(repo => {
      const matchesSearch = !searchTerm || 
        repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (repo.description && repo.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
        repo.topics.some(topic => topic.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesLanguage = !selectedLanguage || repo.language === selectedLanguage;

      return matchesSearch && matchesLanguage;
    });
  }, [repos, searchTerm, selectedLanguage]);

  const handleSearchChange = (value: string) => {
    debouncedSetSearchTerm(value);
  };

  const handleLanguageChange = (value: string) => {
    setSelectedLanguage(value);
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedLanguage('');
    // Clear the debounced search as well
    debouncedSetSearchTerm('');
  };

  const featuredProjects = [
    {
      name: 'DemoTickets',
      category: 'Full stack',
      description: 'Sistema de tickets con RBAC, máquina de estados configurable, SignalR y auditoría completa.',
      stack: ['.NET 6', 'React 19', 'MySQL', 'Docker'],
      repo: 'https://github.com/ReichertK/demotickets-portfolio',
      demo: 'https://demotickets-portfolio.onrender.com',
      accent: 'emerald',
      cover: 'https://opengraph.githubassets.com/portfolio-demotickets/ReichertK/demotickets-portfolio',
    },
    {
      name: 'CEDIAC',
      category: 'Sitio institucional',
      description: 'Sitio institucional moderno con servicios, equipos, sucursales, información médica y navegación responsiva.',
      stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind'],
      repo: 'https://github.com/ReichertK/cediac-modern',
      demo: 'https://reichertk.github.io/cediac-modern/',
      accent: 'blue',
      cover: 'https://opengraph.githubassets.com/portfolio-cediac/ReichertK/cediac-modern',
    },
    {
      name: 'Imprenta C-137',
      category: 'Producto creativo',
      description: 'Editor visual para personalizar tarjetas de Rick & Morty y exportarlas como imágenes PNG.',
      stack: ['React', 'TypeScript', 'Tailwind', 'Framer Motion'],
      repo: 'https://github.com/ReichertK/ryck-y-morty-3',
      demo: 'https://reichertk.github.io/ryck-y-morty-3/',
      accent: 'lime',
      cover: 'https://opengraph.githubassets.com/portfolio-rick/ReichertK/ryck-y-morty-3',
    },
    {
      name: 'PHIR-IT',
      category: 'Web corporativa',
      description: 'Sitio empresarial con catálogo de productos, casos de éxito, SEO, modo oscuro y formulario conectado.',
      stack: ['React 19', 'Vite', 'Tailwind', 'C# / PHP'],
      repo: 'https://github.com/ReichertK/tercer-concepto-web-vic',
      demo: '',
      accent: 'cyan',
      cover: 'https://opengraph.githubassets.com/portfolio-phir/ReichertK/tercer-concepto-web-vic',
    },
  ];

  if (loading) {
    return (
      <>
        <SEO title="Proyectos" />
        <Container className="py-20">
          <SectionTitle 
            title="Proyectos" 
            subtitle="Cargando repositorios desde GitHub..."
            centered 
          />
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
          </div>
        </Container>
      </>
    );
  }

  if (error) {
    return (
      <>
        <SEO title="Proyectos" />
        <Container className="py-20">
          <SectionTitle 
            title="Proyectos" 
            subtitle="Error al cargar los proyectos"
            centered 
          />
          <div className="card p-8 text-center">
            <p className="text-red-400 mb-4">⚠️ {error}</p>
            <p className="text-gray-400">
              Por favor, verifica que la variable de entorno VITE_GITHUB_USERNAME esté configurada correctamente.
            </p>
          </div>
        </Container>
      </>
    );
  }

  return (
    <>
      <SEO 
        title="Proyectos" 
        description="Explora mis proyectos open source y repositorios públicos de GitHub"
      />
      
      <Container className="py-20">
        <SectionTitle 
          title="Proyectos" 
          subtitle="Selección de proyectos representativos y exploración completa de repositorios públicos"
          centered 
        />

        <div className="mb-16 grid md:grid-cols-2 gap-5">
          {featuredProjects.map((project) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card overflow-hidden"
            >
              <div className="relative aspect-[2/1] overflow-hidden border-b border-slate-800 bg-slate-950">
                <img
                  src={project.cover}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  onError={(event) => {
                    event.currentTarget.style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent" />
              </div>
              <div className="border-b border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 px-6 py-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
                    {project.category}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                </div>
                <h3 className="mt-5 text-2xl font-bold text-white">{project.name}</h3>
                <p className="mt-3 min-h-20 leading-7 text-slate-400">{project.description}</p>
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span key={tech} className="rounded-md border border-slate-700 bg-slate-950/50 px-2 py-1 text-xs text-slate-300">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex gap-3">
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer" className="btn-primary px-4 py-2 text-sm">
                      Ver demo
                    </a>
                  )}
                  <a href={project.repo} target="_blank" rel="noreferrer" className="btn-secondary px-4 py-2 text-sm">
                    Código
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <Filters
          searchTerm={searchTerm}
          selectedLanguage={selectedLanguage}
          languages={languages}
          onSearchChange={handleSearchChange}
          onLanguageChange={handleLanguageChange}
          onClear={handleClearFilters}
        />

        {repos.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-gray-400">
              No se encontraron repositorios públicos.
            </p>
          </div>
        ) : filteredRepos.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card p-8 text-center"
          >
            <p className="text-gray-400 mb-4">
              No se encontraron proyectos que coincidan con los filtros actuales.
            </p>
            <button
              onClick={handleClearFilters}
              className="btn-primary"
            >
              Limpiar filtros
            </button>
          </motion.div>
        ) : (
          <>
            {/* Results count */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-6 text-gray-400"
            >
              Mostrando {filteredRepos.length} de {repos.length} proyecto{repos.length !== 1 ? 's' : ''}
            </motion.div>

            {/* Projects Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRepos.map((repo, index) => (
                <ProjectCard 
                  key={repo.id} 
                  repo={repo} 
                  index={index} 
                />
              ))}
            </div>
          </>
        )}

        {/* GitHub Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 mb-4">
            ¿Quieres ver más? Visita mi perfil completo de GitHub
          </p>
          <a
            href="https://github.com/ReichertK"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Ver en GitHub
          </a>
        </motion.div>
      </Container>
    </>
  );
}