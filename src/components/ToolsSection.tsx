import { motion } from 'motion/react';
import { Image, PenTool, Sliders, Video } from 'lucide-react';
import { CREATIVE_TOOLS, type ToolIconKey } from '../data/tools';
import { StarSpark } from './BrandElements';

function ToolIcon({ icon }: { icon: ToolIconKey }) {
  const props = {
    className: 'w-6 h-6 text-[#F8F5FC]',
    strokeWidth: 1.7,
    'aria-hidden': true as const,
  };

  switch (icon) {
    case 'pen-tool':
      return <PenTool {...props} />;
    case 'image':
      return <Image {...props} />;
    case 'video':
      return <Video {...props} />;
    case 'sliders':
      return <Sliders {...props} />;
  }
}

export function ToolsSection() {
  return (
    <section className="relative py-20 sm:py-24 px-5 sm:px-6 lg:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-16 w-[480px] h-[240px] rounded-full bg-[#548BFA]/10 blur-[140px]"
      />

      <div className="relative max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] uppercase tracking-[0.06em] font-semibold text-prisma-title-gradient inline-flex items-center gap-3">
              <span>TECNOLOGIA QUE INSPIRA</span>
              <StarSpark className="w-5 h-5" />
            </h2>
            <p className="mt-2 font-script text-[2.3rem] sm:text-[2.85rem] text-[#F08BCB] leading-none">
              Amazing
            </p>
          </div>

          <p className="text-sm sm:text-base text-[#D8D1EA] max-w-md">
            Infraestrutura criativa de última geração integrada à direção artística humana em cada frame.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {CREATIVE_TOOLS.map((tool, index) => (
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.07, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card rounded-2xl p-6 sm:p-7 group transition-all duration-250 hover:border-[#548BFA]/50 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F08BCB]/22 via-[#9062E8]/20 to-[#548BFA]/22 border border-white/15 flex items-center justify-center transition-transform duration-250 group-hover:scale-105">
                <ToolIcon icon={tool.icon} />
              </div>

              <h3 className="mt-5 font-display text-xl sm:text-2xl font-semibold text-[#F8F5FC]">
                {tool.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#D8D1EA]/88">
                {tool.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
