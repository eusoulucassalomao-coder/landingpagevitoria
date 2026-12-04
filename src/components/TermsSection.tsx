import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { COMMERCIAL_TERMS } from '../data/studio';
import { StarSpark } from './BrandElements';

export function TermsSection() {
  const [openId, setOpenId] = useState<string | null>(COMMERCIAL_TERMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="relative py-20 sm:py-24 px-5 sm:px-6 lg:px-10">
      <div className="relative max-w-4xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] uppercase tracking-[0.06em] font-semibold text-prisma-title-gradient inline-flex items-center justify-center gap-3">
            <span>CONDIÇÕES COMERCIAIS</span>
            <StarSpark className="w-5 h-5" />
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#D8D1EA]">
            Transparência e clareza em todas as etapas da produção.
          </p>
        </div>

        <div className="space-y-3">
          {COMMERCIAL_TERMS.map((term, index) => {
            const isOpen = openId === term.id;
            const num = String(index + 1).padStart(2, '0');

            return (
              <div
                key={term.id}
                className={`rounded-2xl transition-colors duration-200 overflow-hidden ${
                  isOpen ? 'glass-card-luminous' : 'glass-card'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(term.id)}
                  aria-expanded={isOpen}
                  aria-controls={`term-panel-${term.id}`}
                  className="w-full px-5 sm:px-7 py-5 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F08BCB]"
                >
                  <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 min-w-0">
                    <span className="font-display text-lg font-semibold text-[#F08BCB] tabular-nums shrink-0">
                      {num}
                    </span>
                    <span className="text-sm sm:text-base font-medium text-[#F8F5FC] leading-snug">
                      {term.title}
                    </span>
                  </div>

                  <ChevronDown
                    className={`w-5 h-5 text-[#D8D1EA] shrink-0 transition-transform duration-250 ${
                      isOpen ? 'rotate-180 text-[#F08BCB]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`term-panel-${term.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-7 pb-5 pl-12 sm:pl-[3.75rem] text-sm leading-relaxed text-[#D8D1EA]/90">
                        {term.detail}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
