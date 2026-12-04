import { motion } from 'motion/react';
import { ArrowRight, Instagram, MessageCircle } from 'lucide-react';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DEFAULT_URL,
  WHATSAPP_DISPLAY,
} from '../data/studio';
import { PrismaLogo } from './BrandElements';

export function ContactFooter() {
  return (
    <footer id="contato" className="relative overflow-hidden pt-20 sm:pt-28 pb-12 px-5 sm:px-6 lg:px-10">
      {/* Ondas de luz rosa e azul no fundo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 bottom-10 w-[440px] h-[340px] rounded-full bg-[#F08BCB]/16 blur-[140px]" />
        <div className="absolute -right-24 top-12 w-[460px] h-[360px] rounded-full bg-[#548BFA]/18 blur-[150px]" />

        <svg
          viewBox="0 0 1440 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 w-full h-72 sm:h-96 opacity-45"
        >
          <defs>
            <linearGradient id="footer-wave-1" x1="0" y1="200" x2="1440" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F08BCB" stopOpacity="0" />
              <stop offset="35%" stopColor="#F08BCB" stopOpacity="0.8" />
              <stop offset="68%" stopColor="#9062E8" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#548BFA" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="footer-wave-2" x1="0" y1="300" x2="1440" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#548BFA" stopOpacity="0" />
              <stop offset="40%" stopColor="#548BFA" stopOpacity="0.7" />
              <stop offset="75%" stopColor="#F08BCB" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#9062E8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M-60 280 C 260 120, 560 360, 920 190 C 1140 85, 1320 150, 1500 90"
            stroke="url(#footer-wave-1)"
            strokeWidth="1.6"
          />
          <path
            d="M-40 340 C 320 200, 620 400, 980 250 C 1190 165, 1340 240, 1500 180"
            stroke="url(#footer-wave-2)"
            strokeWidth="1.3"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card-luminous rounded-3xl p-8 sm:p-12 lg:p-16 text-center"
        >
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-prisma-gradient leading-tight">
            Vamos criar juntos?
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#E2DCF0] max-w-2xl mx-auto leading-relaxed">
            Transforme suas ideias em conteúdos visuais de impacto. Sua marca merece ser vista de
            uma nova perspectiva.
          </p>

          <div className="mt-8 flex justify-center">
            <a
              href={WHATSAPP_DEFAULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#F08BCB] via-[#9062E8] to-[#548BFA] px-8 py-4 text-sm sm:text-base font-medium text-white shadow-[0_14px_38px_rgba(144,98,232,0.45)] transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F08BCB]"
            >
              <span>Fale Conosco</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Contatos diretos */}
          <div className="mt-9 pt-8 border-t border-white/12 flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-10 text-sm text-[#F8F5FC]/90">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 hover:text-[#F08BCB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F08BCB] rounded-md px-2 py-1"
            >
              <Instagram className="w-4 h-4 text-[#F08BCB]" aria-hidden="true" />
              <span>{INSTAGRAM_HANDLE}</span>
            </a>

            <span aria-hidden="true" className="hidden sm:block h-4 w-px bg-white/15" />

            <a
              href={WHATSAPP_DEFAULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 hover:text-[#548BFA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#548BFA] rounded-md px-2 py-1 tabular-nums"
            >
              <MessageCircle className="w-4 h-4 text-[#548BFA]" aria-hidden="true" />
              <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
            </a>
          </div>
        </motion.div>

        {/* Assinatura do rodapé */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <PrismaLogo />

          <div className="space-y-1.5 md:text-right">
            <p className="text-xs sm:text-sm uppercase tracking-[0.26em] text-[#F8F5FC]/85 font-medium">
              CRIATIVIDADE • TECNOLOGIA • RESULTADOS
            </p>
            <p className="text-xs sm:text-sm text-[#D8D1EA]/75">
              Sua marca sob uma nova perspectiva.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
