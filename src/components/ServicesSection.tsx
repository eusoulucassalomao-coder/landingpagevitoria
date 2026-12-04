import { motion } from 'motion/react';
import {
  ArrowRight,
  Clapperboard,
  Compass,
  Package,
  Share2,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { buildServiceWhatsAppUrl, SERVICES, type ServiceItem } from '../data/studio';
import { StarSpark } from './BrandElements';

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const strokeUrl = 'url(#service-icon-gradient)';
  const commonProps = {
    className: 'w-6 h-6',
    stroke: strokeUrl,
    strokeWidth: 1.75,
    'aria-hidden': true as const,
  };

  switch (icon) {
    case 'clapperboard':
      return <Clapperboard {...commonProps} />;
    case 'user-check':
      return <UserCheck {...commonProps} />;
    case 'package':
      return <Package {...commonProps} />;
    case 'sparkles':
      return <Sparkles {...commonProps} />;
    case 'compass':
      return <Compass {...commonProps} />;
    case 'share-2':
      return <Share2 {...commonProps} />;
  }
}

export function ServicesSection() {
  return (
    <section id="servicos" className="relative py-20 sm:py-28 px-5 sm:px-6 lg:px-10">
      {/* Definição global de gradiente SVG para ícones Lucide */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <linearGradient id="service-icon-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F08BCB" />
            <stop offset="52%" stopColor="#9062E8" />
            <stop offset="100%" stopColor="#548BFA" />
          </linearGradient>
        </defs>
      </svg>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-24 w-[400px] h-[360px] rounded-full bg-[#9062E8]/12 blur-[140px]"
      />

      <div className="relative max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] uppercase tracking-[0.06em] font-semibold text-prisma-title-gradient inline-flex items-center gap-3">
              <span>NOSSOS SERVIÇOS</span>
              <StarSpark className="w-5 h-5" />
            </h2>

            <p className="mt-3 font-display text-2xl sm:text-3xl text-[#F8F5FC]">
              Do conceito à{' '}
              <span className="font-script text-[2.3rem] sm:text-[2.85rem] text-[#F08BCB] font-normal leading-none">
                realidade.
              </span>
            </p>

            <p className="mt-2.5 text-sm sm:text-base text-[#D8D1EA] leading-relaxed">
              Soluções criativas e inovadoras para destacar sua marca no digital.
            </p>
          </div>

          <a
            href={buildServiceWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 self-start lg:self-auto rounded-full bg-gradient-to-r from-[#F08BCB] via-[#9062E8] to-[#548BFA] px-6 py-3.5 text-sm font-medium text-white whitespace-nowrap shrink-0 shadow-[0_10px_30px_rgba(144,98,232,0.35)] transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F08BCB]"
          >
            <span>Solicite um Orçamento</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                delay: index * 0.05,
                duration: 0.45,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-card rounded-2xl p-6 sm:p-7 group transition-all duration-250 hover:border-[#F08BCB]/45 hover:-translate-y-1 hover:shadow-[0_24px_55px_-20px_rgba(144,98,232,0.38)]"
            >
              <div className="w-12 h-12 rounded-xl border border-white/15 bg-gradient-to-br from-[#F08BCB]/15 via-[#9062E8]/12 to-[#548BFA]/15 flex items-center justify-center transition-transform duration-250 group-hover:scale-105 group-hover:border-[#F08BCB]/45">
                <ServiceIcon icon={service.icon} />
              </div>

              <h3 className="mt-5 font-display text-xl sm:text-2xl font-semibold text-[#F8F5FC] leading-snug">
                {service.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#D8D1EA]/88">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
