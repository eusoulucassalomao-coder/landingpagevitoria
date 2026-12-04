import { useEffect } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 24 });

  const imgX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const imgY = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const glowX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const glowY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const handleMouseMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      mouseX.set(nx);
      mouseY.set(ny);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY, shouldReduceMotion]);

  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#171526] flex items-end md:items-center"
    >
      {/* Fundo Desktop (horizontal) — ancorado à direita, sem triângulos extras sobre a foto */}
      <motion.div
        style={shouldReduceMotion ? undefined : { x: imgX, y: imgY, scale: 1.035 }}
        className="hidden md:block absolute inset-0 pointer-events-none"
      >
        <img
          src="/assets/aistudio/hero-desktop_564ea820.jpg"
          alt="Fundadora da PRISMA CREATOR iluminada por triângulo neon rosa e azul"
          className="w-full h-full object-cover object-right"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Fundo Celular (vertical) — rosto inteiro visível no topo/meio, texto apenas no terço inferior escuro */}
      <div className="md:hidden absolute inset-0 pointer-events-none">
        <img
          src="/assets/aistudio/hero-mobile_db88880c.jpg"
          alt="Fundadora da PRISMA CREATOR com iluminação neon rosa e azul"
          className="w-full h-full object-cover object-top"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Máscaras em degradê para fundir bordas da foto ao fundo #171526 sem retângulos */}
      {/* Desktop: escurecimento suave à esquerda e nas bordas */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, #171526 0%, rgba(23,21,38,0.92) 34%, rgba(23,21,38,0.52) 52%, rgba(23,21,38,0.08) 76%, rgba(23,21,38,0.35) 100%)',
        }}
      />
      {/* Mobile: preserva o rosto 100% visível em cima e escurece apenas o terço inferior + bordas */}
      <div
        aria-hidden="true"
        className="md:hidden absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(23,21,38,0.35) 0%, rgba(23,21,38,0) 18%, rgba(23,21,38,0) 52%, rgba(23,21,38,0.82) 68%, #171526 88%, #171526 100%)',
        }}
      />
      {/* Fusão inferior e superior universal */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#171526] via-[#171526]/70 to-transparent pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#171526]/75 to-transparent pointer-events-none"
      />

      {/* Camadas sutis de fumaça/brilho apenas sobre as áreas escuras à esquerda e base */}
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { x: glowX, y: glowY }}
        className="pointer-events-none absolute -left-24 top-1/4 w-[380px] h-[380px] rounded-full bg-[#9062E8]/18 blur-[120px]"
      />
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { x: glowX, y: glowY }}
        className="pointer-events-none absolute left-12 bottom-10 w-[300px] h-[240px] rounded-full bg-[#F08BCB]/12 blur-[110px]"
      />

      {/* Conteúdo textual */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 pt-[54vh] pb-12 md:pt-28 md:pb-20">
        <div className="max-w-xl lg:max-w-[600px]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="font-display uppercase font-semibold tracking-[0.06em] leading-[0.95] text-[clamp(2.85rem,7.8vw,5.4rem)] text-prisma-gradient drop-shadow-[0_6px_30px_rgba(23,21,38,0.85)]">
              PORTFÓLIO
            </h1>
          </motion.div>

          {/* "PRISMA CREATOR" espaçado entre duas linhas finas */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 sm:mt-5 max-w-[340px] sm:max-w-[400px]"
          >
            <div className="h-px w-full bg-gradient-to-r from-[#F08BCB]/65 via-[#9062E8]/45 to-transparent" />
            <p className="py-2 font-display text-xs sm:text-sm uppercase tracking-[0.42em] text-[#F8F5FC]/90">
              PRISMA CREATOR
            </p>
            <div className="h-px w-full bg-gradient-to-r from-[#548BFA]/65 via-[#9062E8]/45 to-transparent" />
          </motion.div>

          {/* Subtítulo com destaque manuscrito rosa */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 sm:mt-7 font-display text-2xl sm:text-3xl lg:text-[2.2rem] font-normal text-[#F8F5FC] leading-snug"
          >
            Sua marca sob uma{' '}
            <span className="font-script text-[2.25rem] sm:text-[2.85rem] lg:text-[3.15rem] text-[#F08BCB] font-normal inline-block leading-none align-baseline drop-shadow-[0_0_18px_rgba(240,139,203,0.4)]">
              nova perspectiva.
            </span>
          </motion.p>

          {/* Descrição */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#D8D1EA] max-w-md"
          >
            Criatividade, tecnologia e estratégia para transformar ideias em conteúdos incríveis.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <a
              href="#projetos"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F08BCB] via-[#9062E8] to-[#548BFA] px-6 py-3 sm:px-7 sm:py-3.5 text-sm font-medium text-white whitespace-nowrap shrink-0 shadow-[0_10px_32px_rgba(144,98,232,0.4)] transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F08BCB]"
            >
              <span>Nossos Projetos</span>
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#sobre"
              className="inline-flex items-center gap-2 rounded-full border border-[#F8F5FC]/30 bg-[#171526]/45 backdrop-blur-md px-6 py-3 sm:px-7 sm:py-3.5 text-sm font-medium text-[#F8F5FC] whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#F08BCB]/70 hover:bg-white/10 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F08BCB]"
            >
              <span>Conheça Mais</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
