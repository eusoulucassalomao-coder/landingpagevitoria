import { useEffect, useId, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_DEFAULT_URL } from '../data/studio';

interface PrismaLogoProps {
  compact?: boolean;
  className?: string;
}

export function PrismaLogo({ compact = false, className = '' }: PrismaLogoProps) {
  const gradId = useId();

  return (
    <div className={`inline-flex items-center gap-3 shrink-0 ${className}`}>
      <svg
        width={compact ? 30 : 36}
        height={compact ? 30 : 36}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_0_12px_rgba(240,139,203,0.35)]"
      >
        <defs>
          <linearGradient id={`${gradId}-a`} x1="4" y1="6" x2="36" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F08BCB" />
            <stop offset="52%" stopColor="#9062E8" />
            <stop offset="100%" stopColor="#548BFA" />
          </linearGradient>
          <linearGradient id={`${gradId}-b`} x1="38" y1="8" x2="8" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#548BFA" />
            <stop offset="50%" stopColor="#9062E8" />
            <stop offset="100%" stopColor="#F08BCB" />
          </linearGradient>
        </defs>
        {/* Triângulo principal ascendente */}
        <polygon
          points="20,5 37,33 5,33"
          stroke={`url(#${gradId}-a)`}
          strokeWidth="2.1"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Segundo triângulo entrelaçado invertido/deslocado */}
        <polygon
          points="24,39 39,11 9,15"
          stroke={`url(#${gradId}-b)`}
          strokeWidth="1.9"
          strokeLinejoin="round"
          strokeOpacity="0.92"
          fill="none"
        />
      </svg>
      <div className="flex flex-col leading-none font-display uppercase whitespace-nowrap">
        <span className="text-[15px] sm:text-base font-semibold tracking-[0.26em] text-[#F8F5FC]">
          PRISMA
        </span>
        <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.34em] text-[#F8F5FC]/75 mt-1">
          CREATOR
        </span>
      </div>
    </div>
  );
}

export function StarSpark({ className = 'w-5 h-5' }: { className?: string }) {
  const gradId = useId();
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`inline-block shrink-0 ${className}`}
    >
      <defs>
        <linearGradient id={gradId} x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F08BCB" />
          <stop offset="50%" stopColor="#F8F5FC" />
          <stop offset="100%" stopColor="#548BFA" />
        </linearGradient>
      </defs>
      <path
        d="M12 1.5C12.6 7.4 16.6 11.4 22.5 12C16.6 12.6 12.6 16.6 12 22.5C11.4 16.6 7.4 12.6 1.5 12C7.4 11.4 11.4 7.4 12 1.5Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2.5px] z-[70] origin-left bg-gradient-to-r from-[#F08BCB] via-[#9062E8] to-[#548BFA] shadow-[0_0_12px_rgba(240,139,203,0.6)]"
    />
  );
}

export function CursorGlow() {
  const shouldReduceMotion = useReducedMotion();
  const [pos, setPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: -500,
    y: -500,
    visible: false,
  });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    let frame = 0;
    const handleMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setPos({ x: clientX, y: clientY, visible: true });
      });
    };

    const handleLeave = () => {
      setPos((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion || !pos.visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden hidden lg:block"
    >
      <div
        className="w-[460px] h-[460px] rounded-full opacity-[0.13] transition-opacity duration-300"
        style={{
          transform: `translate3d(${pos.x - 230}px, ${pos.y - 230}px, 0)`,
          background:
            'radial-gradient(circle, rgba(240,139,203,0.65) 0%, rgba(144,98,232,0.4) 38%, rgba(84,139,250,0.18) 65%, transparent 75%)',
          filter: 'blur(36px)',
        }}
      />
    </div>
  );
}

export function WhatsAppFloatButton() {
  return (
    <a
      href={WHATSAPP_DEFAULT_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a PRISMA CREATOR pelo WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 group flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#F08BCB] via-[#9062E8] to-[#548BFA] p-[1.5px] shadow-[0_12px_32px_rgba(84,139,250,0.32)] transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F08BCB]"
    >
      <span className="flex items-center gap-2 rounded-full bg-[#171526]/95 px-3.5 py-2.5 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-medium text-[#F8F5FC] backdrop-blur-md transition-colors group-hover:bg-[#171526]/75">
        <MessageCircle className="w-4 h-4 text-[#F08BCB]" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
      </span>
    </a>
  );
}
