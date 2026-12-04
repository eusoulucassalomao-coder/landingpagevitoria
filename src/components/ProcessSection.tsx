import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { StarSpark } from './BrandElements';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'CONCEITO',
    description: 'Entendimento do produto, público e objetivo da campanha.',
    color: '#F08BCB',
  },
  {
    number: '02',
    title: 'CRIAÇÃO',
    description: 'Desenvolvimento das cenas e produção com Inteligência Artificial.',
    color: '#9062E8',
  },
  {
    number: '03',
    title: 'FINALIZAÇÃO',
    description: 'Edição, ajustes e preparação do vídeo para entrega.',
    color: '#548BFA',
  },
];

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 78%', 'end 60%'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const step1Glow = useTransform(scrollYProgress, [0, 0.25], [0.25, 1]);
  const step2Glow = useTransform(scrollYProgress, [0.25, 0.55], [0.25, 1]);
  const step3Glow = useTransform(scrollYProgress, [0.55, 0.85], [0.25, 1]);
  const glows = [step1Glow, step2Glow, step3Glow];

  return (
    <section ref={sectionRef} className="relative py-20 sm:py-28 px-5 sm:px-6 lg:px-10">
      <div className="relative max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] uppercase tracking-[0.06em] font-semibold text-prisma-title-gradient inline-flex items-center justify-center gap-3">
            <span>NOSSO PROCESSO</span>
            <StarSpark className="w-5 h-5" />
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#D8D1EA]">
            Da compreensão estratégica à entrega final, cada etapa é conduzida com precisão visual.
          </p>
        </div>

        {/* Linha do tempo com três círculos neon e setas que se acendem na rolagem */}
        <div className="relative">
          {/* Conector horizontal de fundo (desktop) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-11 left-[16%] right-[16%] h-[2px] bg-white/10 overflow-hidden rounded-full"
          >
            <motion.div
              style={{ scaleX: shouldReduceMotion ? 1 : lineScale }}
              className="w-full h-full origin-left bg-gradient-to-r from-[#F08BCB] via-[#9062E8] to-[#548BFA] shadow-[0_0_16px_rgba(240,139,203,0.75)]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 relative z-10">
            {PROCESS_STEPS.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Círculo neon com numeração */}
                <motion.div
                  style={{ opacity: shouldReduceMotion ? 1 : glows[index] }}
                  className="relative w-[88px] h-[88px] rounded-full p-[1.5px] bg-gradient-to-br from-[#F08BCB] via-[#9062E8] to-[#548BFA] shadow-[0_0_32px_rgba(144,98,232,0.45)]"
                >
                  <div className="w-full h-full rounded-full bg-[#171526] flex items-center justify-center">
                    <span className="font-display text-2xl sm:text-3xl font-semibold text-[#F8F5FC] tabular-nums">
                      {step.number}
                    </span>
                  </div>
                </motion.div>

                {/* Seta conectora entre etapas (desktop) */}
                {index < PROCESS_STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden md:flex items-center justify-center absolute top-8 -right-6 lg:-right-8 w-8 h-6 text-[#F08BCB]/85"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </div>
                )}

                <div className="mt-6 glass-card rounded-2xl p-6 w-full">
                  <h3 className="font-display text-xl sm:text-2xl uppercase tracking-[0.14em] font-semibold text-[#F8F5FC]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#D8D1EA]">
                    {step.description}
                  </p>
                </div>

                {/* Seta conectora no celular */}
                {index < PROCESS_STEPS.length - 1 && (
                  <div aria-hidden="true" className="md:hidden mt-4 text-[#F08BCB]/75">
                    <ArrowDown className="w-5 h-5" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
