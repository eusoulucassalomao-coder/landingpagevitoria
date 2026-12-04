import { Fragment, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Play, X } from 'lucide-react';
import { PrismaLogo } from './BrandElements';
import { WHATSAPP_DEFAULT_URL } from '../data/studio';

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#171526]/82 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.4)]'
            : 'bg-gradient-to-b from-[#171526]/85 via-[#171526]/35 to-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-[74px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Zona 1: Marca */}
          <a
            href="#inicio"
            aria-label="PRISMA CREATOR — Voltar ao início"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F08BCB] rounded-md"
          >
            <PrismaLogo compact />
          </a>

          {/* Zona 2: Links separados por linhas finas */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-3.5 lg:gap-5"
          >
            {NAV_LINKS.map((link, idx) => (
              <Fragment key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-normal tracking-wide text-[#F8F5FC]/80 hover:text-[#F8F5FC] transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-gradient-to-r after:from-[#F08BCB] after:to-[#548BFA] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F08BCB] rounded-sm"
                >
                  {link.label}
                </a>
                {idx < NAV_LINKS.length - 1 && (
                  <span aria-hidden="true" className="h-3.5 w-px bg-white/15 shrink-0" />
                )}
              </Fragment>
            ))}
          </nav>

          {/* Zona 3: Botão contornado "▶ Vamos Criar?" + Hambúrguer no celular */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={WHATSAPP_DEFAULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 rounded-full border border-[#F08BCB]/55 bg-[#171526]/40 px-4 py-2 text-xs lg:text-sm font-medium text-[#F8F5FC] whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#F08BCB] hover:bg-[#F08BCB]/12 hover:shadow-[0_0_24px_rgba(240,139,203,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F08BCB]"
            >
              <Play className="w-3 h-3 fill-[#F08BCB] text-[#F08BCB]" aria-hidden="true" />
              <span>Vamos Criar?</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 bg-[#171526]/70 text-[#F8F5FC] backdrop-blur-md transition-colors hover:border-[#F08BCB]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F08BCB]"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Menu hambúrguer em tela cheia no celular */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu principal"
            className="fixed inset-0 z-[80] bg-[#110F1D]/96 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-8"
          >
            {/* Luz ambiental sutil */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#F08BCB]/20 blur-[90px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#548BFA]/20 blur-[90px]"
            />

            <div className="relative flex items-center justify-between">
              <PrismaLogo compact />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Fechar menu"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 bg-white/5 text-[#F8F5FC] hover:border-[#F08BCB]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F08BCB]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Navegação móvel" className="relative flex flex-col gap-5 my-auto">
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + index * 0.05, duration: 0.25 }}
                  className="font-display text-3xl tracking-wider uppercase text-[#F8F5FC]/90 hover:text-[#F08BCB] transition-colors py-1 border-b border-white/10"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="relative pt-4">
              <a
                href={WHATSAPP_DEFAULT_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#F08BCB] via-[#9062E8] to-[#548BFA] px-6 py-4 text-base font-medium text-white shadow-[0_12px_36px_rgba(144,98,232,0.4)]"
              >
                <Play className="w-4 h-4 fill-white" aria-hidden="true" />
                <span>Vamos Criar?</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
