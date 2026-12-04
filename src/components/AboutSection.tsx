import { motion } from 'motion/react';
import { StarSpark } from './BrandElements';

const PILLARS = [
  'Criatividade',
  'Tecnologia',
  'Inovação',
  'Estratégia',
  'Impacto visual',
];

export function AboutSection() {
  return (
    <section id="sobre" className="relative py-20 sm:py-28 px-5 sm:px-6 lg:px-10">
      {/* Brilho atmosférico sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-10 w-[420px] h-[340px] rounded-full bg-[#548BFA]/10 blur-[130px]"
      />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card rounded-3xl p-7 sm:p-11 lg:p-14 relative overflow-hidden"
        >
          {/* Feixe curvo luminoso decorativo */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 180"
            fill="none"
            className="pointer-events-none absolute -top-10 -right-12 w-80 sm:w-[440px] opacity-35"
          >
            <path
              d="M10 160 C 160 30, 360 150, 590 20"
              stroke="url(#about-beam)"
              strokeWidth="1.4"
            />
            <defs>
              <linearGradient id="about-beam" x1="10" y1="160" x2="590" y2="20" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F08BCB" stopOpacity="0" />
                <stop offset="50%" stopColor="#9062E8" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#548BFA" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] uppercase tracking-[0.06em] font-semibold text-prisma-title-gradient inline-flex items-center gap-3">
                <span>SOBRE NÓS</span>
                <StarSpark className="w-5 h-5" />
              </h2>
              <div className="mt-4 h-px w-24 bg-gradient-to-r from-[#F08BCB] via-[#9062E8] to-transparent" />
            </div>

            <div className="lg:col-span-8 space-y-5">
              <p className="text-base sm:text-lg leading-relaxed text-[#F8F5FC]/92 font-light">
                A <strong className="font-medium text-[#F8F5FC]">PRISMA CREATOR</strong> é um estúdio
                criativo especializado na produção de vídeos publicitários com Inteligência
                Artificial. Unimos tecnologia, criatividade e estética cinematográfica para
                transformar produtos em experiências visuais capazes de despertar interesse,
                valorizar marcas e criar novas possibilidades de comunicação.
              </p>

              <p className="text-base sm:text-lg leading-relaxed text-[#D8D1EA] font-light">
                Nosso propósito é oferecer às empresas, especialmente pequenos negócios e lojas,
                novas maneiras de apresentar seus produtos ao público.
              </p>

              {/* Cinco pílulas animadas */}
              <div className="pt-4 flex flex-wrap gap-2.5 sm:gap-3" role="list" aria-label="Pilares do estúdio">
                {PILLARS.map((pillar, index) => (
                  <motion.span
                    key={pillar}
                    role="listitem"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      delay: 0.08 + index * 0.06,
                      duration: 0.4,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{ y: -3, scale: 1.03 }}
                    className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs sm:text-sm font-medium tracking-wide text-[#F8F5FC] transition-colors duration-200 hover:border-[#F08BCB]/60 hover:bg-[#F08BCB]/10 hover:shadow-[0_0_20px_rgba(240,139,203,0.2)] cursor-default select-none"
                  >
                    {pillar}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
