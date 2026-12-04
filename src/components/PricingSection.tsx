import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { buildPlanWhatsAppUrl, PRICING_PACKAGES } from '../data/studio';
import { StarSpark } from './BrandElements';

export function PricingSection() {
  return (
    <section id="pacotes" className="relative py-20 sm:py-28 px-5 sm:px-6 lg:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-28 w-[620px] h-[360px] rounded-full bg-[#9062E8]/14 blur-[150px]"
      />

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] uppercase tracking-[0.06em] font-semibold text-prisma-title-gradient inline-flex items-center justify-center gap-3">
            <span>PACOTES E VALORES</span>
            <StarSpark className="w-5 h-5" />
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#D8D1EA]">
            Escolha o formato ideal para o momento da sua marca. Todos os planos incluem produção completa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6 items-stretch">
          {PRICING_PACKAGES.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: index * 0.07, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className={`relative rounded-3xl p-7 flex flex-col justify-between transition-transform duration-250 hover:-translate-y-1 ${
                pkg.featured ? 'glass-card-luminous' : 'glass-card'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-[#F8F5FC]">
                    {pkg.name}
                  </h3>
                  <span className="text-xs uppercase tracking-[0.18em] text-[#F08BCB] font-medium whitespace-nowrap">
                    {pkg.videosLabel}
                  </span>
                </div>

                <div className="mt-5 pb-5 border-b border-white/10">
                  <div className="font-display text-4xl sm:text-[2.6rem] font-semibold text-[#F8F5FC] tabular-nums leading-none">
                    {pkg.price}
                  </div>
                  <p className="mt-2 text-xs text-[#D8D1EA]/80">{pkg.unitNote}</p>
                </div>

                <ul className="mt-5 space-y-3" aria-label={`Itens incluídos no pacote ${pkg.name}`}>
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#E2DCF0]">
                      <Check
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          pkg.featured ? 'text-[#F08BCB]' : 'text-[#548BFA]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <a
                  href={buildPlanWhatsAppUrl(pkg.name, pkg.videosLabel, pkg.price)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F08BCB] ${
                    pkg.featured
                      ? 'bg-gradient-to-r from-[#F08BCB] via-[#9062E8] to-[#548BFA] text-white shadow-[0_10px_28px_rgba(240,139,203,0.35)] hover:brightness-110'
                      : 'border border-white/20 bg-white/[0.04] text-[#F8F5FC] hover:border-[#F08BCB]/65 hover:bg-[#F08BCB]/10'
                  }`}
                >
                  <span>Quero este</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
