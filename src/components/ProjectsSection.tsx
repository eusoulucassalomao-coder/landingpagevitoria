import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Dumbbell,
  Flame,
  Footprints,
  Gem,
  Luggage,
  Play,
  Shirt,
  Sparkles,
  Zap,
} from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/projects';
import { WHATSAPP_NUMBER } from '../data/studio';
import { StarSpark } from './BrandElements';
import { VideoModal } from './VideoModal';

type FilterOption = 'Todos' | ProjectCategory;

const FILTERS: FilterOption[] = ['Todos', 'Cinematográfico', 'Comercial direto'];

function getPlaceholderIcon(icon?: ProjectItem['placeholderIcon']) {
  switch (icon) {
    case 'boxing':
      return Zap;
    case 'gem':
      return Gem;
    case 'sandal':
      return Footprints;
    case 'fitness':
      return Dumbbell;
    case 'shirt':
      return Shirt;
    case 'flame':
      return Flame;
    case 'luggage':
      return Luggage;
    case 'sparkles':
    default:
      return Sparkles;
  }
}

interface ProjectCardProps {
  project: ProjectItem;
  onSelectVideo: (project: ProjectItem) => void;
}

function ProjectCard({ project, onSelectVideo }: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  const [hovered, setHovered] = useState(false);

  const hasVideo = Boolean(project.videoSrc);
  const PlaceholderIcon = getPlaceholderIcon(project.placeholderIcon);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 10;
    const rotateX = (0.5 - y) * 10;
    setTilt({
      rotateX,
      rotateY,
      glowX: x * 100,
      glowY: y * 100,
    });
  };

  const handleMouseEnter = () => {
    setHovered(true);
    if (hasVideo && videoRef.current) {
      videoRef.current.muted = true;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
    if (hasVideo && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const handleAction = () => {
    if (hasVideo) {
      onSelectVideo(project);
    } else {
      const msg = encodeURIComponent(
        `Olá! Vi o projeto "${project.title}" (em breve) no portfólio da Prisma Creator e gostaria de saber mais sobre esse formato.`
      );
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="snap-center shrink-0 w-[80vw] sm:w-[320px] md:w-auto"
      style={{ perspective: 1000 }}
    >
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleAction}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleAction();
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={
          hasVideo
            ? `Assistir vídeo do projeto ${project.title} (${project.category})`
            : `${project.title} — Vídeo em breve. Solicitar prévia no WhatsApp`
        }
        style={{
          transform: shouldReduceMotion
            ? undefined
            : `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition: hovered ? 'transform 120ms ease-out' : 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className={`group relative aspect-[9/14] w-full rounded-2xl overflow-hidden cursor-pointer select-none border transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F08BCB] ${
          hovered
            ? 'border-[#F08BCB]/65 shadow-[0_24px_60px_-16px_rgba(144,98,232,0.45)]'
            : 'border-white/12 shadow-[0_18px_45px_-22px_rgba(0,0,0,0.75)]'
        } bg-[#141222]`}
      >
        {/* Brilho dinâmico ao passar o mouse */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(240,139,203,0.22), rgba(84,139,250,0.08) 45%, transparent 72%)`,
          }}
        />

        {hasVideo ? (
          <>
            {/* Capa estática */}
            {project.coverSrc && (
              <img
                src={project.coverSrc}
                alt={`Capa do projeto ${project.title}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            )}
            {/* Prévia em vídeo sem som ao passar o mouse */}
            <video
              ref={videoRef}
              src={project.videoSrc}
              poster={project.coverSrc}
              muted
              loop
              playsInline
              preload="metadata"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                hovered ? 'opacity-100' : 'opacity-0'
              }`}
            />
            {/* Scrim de leitura */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#100E1B] via-[#100E1B]/45 to-[#100E1B]/25"
            />
          </>
        ) : (
          /* Card elegante "Vídeo em breve" com degradê e ícone */
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background: `radial-gradient(circle at 25% 20%, ${project.accentColor}26 0%, transparent 55%), radial-gradient(circle at 80% 75%, rgba(84,139,250,0.18) 0%, transparent 55%), linear-gradient(165deg, #1F1B33 0%, #141222 100%)`,
              }}
            />
            <div className="relative z-10 -mt-14 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl border border-white/15 bg-white/[0.05] backdrop-blur-md flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#F08BCB]/50">
                <PlaceholderIcon className="w-7 h-7 text-[#F08BCB]" aria-hidden="true" />
              </div>
              <span className="mt-4 text-[11px] uppercase tracking-[0.26em] text-[#F8F5FC]/60 font-medium">
                Vídeo em breve
              </span>
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#100E1B] via-[#100E1B]/20 to-transparent"
            />
          </div>
        )}

        {/* Topo do card: Numeração + indicador discreto de vídeo */}
        <div className="relative z-10 flex items-center justify-between p-5">
          <span className="font-display text-2xl sm:text-[26px] font-semibold tracking-wider text-[#F8F5FC]/90 tabular-nums">
            {project.number}
          </span>
          {hasVideo && (
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#F8F5FC]/80">
              <Play className="w-3 h-3 fill-[#F08BCB] text-[#F08BCB]" aria-hidden="true" />
              <span>9:16</span>
            </span>
          )}
        </div>

        {/* Rodapé do card: Categoria sem caixa, título, descrição curta e botão redondo com seta */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 flex items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-[0.18em] text-[#F08BCB] font-medium">
              {project.category}
            </p>
            <h3 className="mt-1 font-display text-xl sm:text-2xl font-semibold text-[#F8F5FC] leading-tight">
              {project.title}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-[#D8D1EA]/85 line-clamp-2 leading-relaxed">
              {project.description}
            </p>
          </div>

          <span
            aria-hidden="true"
            className="w-10 h-10 rounded-full shrink-0 border border-white/25 bg-[#171526]/70 backdrop-blur-md flex items-center justify-center text-[#F8F5FC] transition-all duration-200 group-hover:border-[#F08BCB] group-hover:bg-gradient-to-r group-hover:from-[#F08BCB] group-hover:to-[#548BFA] group-hover:scale-105"
          >
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterOption>('Todos');
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    filter === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  const visibleProjects =
    filter === 'Todos' && !showAll ? filteredProjects.slice(0, 6) : filteredProjects;

  return (
    <section id="projetos" className="relative py-20 sm:py-28 px-5 sm:px-6 lg:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-40 w-[380px] h-[380px] rounded-full bg-[#F08BCB]/10 blur-[140px]"
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Cabeçalho da seção + Filtro por estilo */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] uppercase tracking-[0.06em] font-semibold text-prisma-title-gradient inline-flex items-center gap-3">
              <span>PROJETOS EM DESTAQUE</span>
              <StarSpark className="w-5 h-5" />
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#D8D1EA] max-w-xl">
              Passe o mouse para assistir à prévia ou clique no projeto para abrir em tela cheia com áudio.
            </p>
          </div>

          {/* Filtro por estilo */}
          <div
            role="tablist"
            aria-label="Filtrar projetos por estilo"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] p-1.5 backdrop-blur-md self-start lg:self-auto"
          >
            {FILTERS.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F08BCB] ${
                    active
                      ? 'bg-gradient-to-r from-[#F08BCB] via-[#9062E8] to-[#548BFA] text-white shadow-[0_6px_20px_rgba(144,98,232,0.35)]'
                      : 'text-[#D8D1EA] hover:text-[#F8F5FC]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Celular: Carrossel deslizável | Tablet/Desktop: Grade */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-5 px-5 sm:mx-0 sm:px-0 no-scrollbar md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-7 md:overflow-visible md:pb-0">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelectVideo={setSelectedProject}
            />
          ))}
        </div>

        <p className="md:hidden mt-1 text-xs text-[#D8D1EA]/65 text-center">
          Deslize para o lado para explorar os projetos
        </p>

        {/* Link "Ver todos os projetos →" */}
        {filter === 'Todos' && (
          <div className="mt-10 sm:mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="group inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#F8F5FC] hover:text-[#F08BCB] transition-colors py-2 px-4 rounded-full border border-white/15 bg-white/[0.03] hover:border-[#F08BCB]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F08BCB]"
            >
              <span>{showAll ? 'Mostrar projetos principais' : 'Ver todos os projetos'}</span>
              <ArrowRight
                className={`w-4 h-4 transition-transform duration-200 ${
                  showAll ? '-rotate-90' : 'group-hover:translate-x-1'
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        )}
      </div>

      {/* Modal 9:16 com som */}
      <VideoModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
