import { useState } from 'react';
import { motion } from 'motion/react';
import { Film, Target } from 'lucide-react';
import { StarSpark } from './BrandElements';

type LanguageKey = 'cinematografico' | 'comercial';

interface LanguagePanel {
  key: LanguageKey;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  accent: string;
}

const PANELS: LanguagePanel[] = [
  {
    key: 'cinematografico',
    number: '01',
    title: 'Cinematográfico',
    subtitle: 'Imersão, atmosfera e narrativa visual',
    description:
      'Cenários personalizados, iluminação dramática, narrativa envolvente e experiências visuais que elevam o valor percebido da marca.',
    highlights: ['Cenários exclusivos', 'Direção de luz & clima', 'Ritmo narrativo'],
    accent: '#F08BCB',
  },
  {
    key: 'comercial',
    number: '02',
    title: 'Comercial direto',
    subtitle: 'Clareza, dinamismo e foco em conversão',
    description:
      'Apresentação objetiva de produtos, benefícios e diferenciais com leitura rápida e forte apelo para anúncios e vendas.',
    highlights: ['Benefícios em primeiro plano', 'Apresentação objetiva', 'Foco em diferenciais'],
    accent: '#548BFA',
  },
];

export function CreativeLanguageSection() {
  const [activeKey, setActiveKey] = useState<LanguageKey>('cinematografico');

  return (
    <section className="relative py-20 sm:py-24 px-5 sm:px-6 lg:px-10">
      <div className="relative max-w-7xl mx-auto">
        <div className="mb-10 sm:mb-12">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] uppercase tracking-[0.06em] font-semibold text-prisma-title-gradient inline-flex items-center gap-3">
            <span>NOSSA LINGUAGEM CRIATIVA</span>
            <StarSpark className="w-5 h-5" />
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#D8D1EA] max-w-2xl">
            Duas abordagens complementares — toque ou passe o mouse para explorar cada direção visual.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 sm:gap-5">
          {PANELS.map((panel) => {
            const isActive = activeKey === panel.key;
            const Icon = panel.key === 'cinematografico' ? Film : Target;

            return (
              <motion.div
                key={panel.key}
                layout
                onMouseEnter={() => setActiveKey(panel.key)}
                onClick={() => setActiveKey(panel.key)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveKey(panel.key);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className={`relative overflow-hidden rounded-3xl p-7 sm:p-10 cursor-pointer transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F08BCB] ${
                  isActive
                    ? 'lg:flex-[1.45] glass-card-luminous'
                    : 'lg:flex-[0.85] glass-card opacity-85 hover:opacity-100'
                }`}
              >
                {/* Feixe de luz decorativo interno */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 w-64 h-64 rounded-full blur-[90px] transition-opacity duration-500"
                  style={{
                    backgroundColor: panel.accent,
                    opacity: isActive ? 0.24 : 0.08,
                  }}
                />

                <div className="relative z-10 flex flex-col justify-between h-full min-h-[240px] sm:min-h-[280px]">
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-3">
                      <span className="font-display text-2xl font-semibold text-[#F8F5FC]/70 tabular-nums">
                        {panel.number}
                      </span>
                      <span aria-hidden="true" className="h-4 w-px bg-white/20" />
                      <span className="text-xs uppercase tracking-[0.2em] text-[#F08BCB]">
                        {panel.subtitle}
                      </span>
                    </div>

                    <div className="w-11 h-11 rounded-full border border-white/15 bg-white/[0.05] flex items-center justify-center shrink-0">
                      <Icon
                        className="w-5 h-5"
                        style={{ color: panel.accent }}
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div className="mt-8">
                    <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#F8F5FC]">
                      {panel.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#E2DCF0] max-w-xl">
                      {panel.description}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#D8D1EA]/85">
                      {panel.highlights.map((item, idx) => (
                        <span key={item} className="inline-flex items-center gap-3">
                          <span>{item}</span>
                          {idx < panel.highlights.length - 1 && (
                            <span aria-hidden="true" className="text-[#F08BCB]">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
