import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface VideoModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function VideoModal({ project, onClose }: VideoModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  useEffect(() => {
    if (project?.videoSrc && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.muted = false;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Caso o navegador bloqueie autoplay com áudio, mantém controles visíveis
        });
      }
    }
  }, [project]);

  return (
    <AnimatePresence>
      {project && project.videoSrc && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0C0B16]/90 backdrop-blur-xl p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col items-center max-w-md w-full"
          >
            {/* Botão Fechar */}
            <div className="w-full flex items-center justify-between gap-4 mb-3">
              <div className="min-w-0">
                <p className="text-xs tracking-[0.2em] uppercase text-[#F08BCB]">
                  {project.number} · {project.category}
                </p>
                <h3
                  id="video-modal-title"
                  className="font-display text-xl sm:text-2xl text-[#F8F5FC] truncate"
                >
                  {project.title}
                </h3>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Fechar vídeo"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/20 bg-white/10 text-[#F8F5FC] shrink-0 transition-colors hover:border-[#F08BCB] hover:bg-[#F08BCB]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F08BCB]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Player Vertical 9:16 com som e controles */}
            <div className="relative w-full max-w-[360px] aspect-[9/16] max-h-[76vh] rounded-2xl overflow-hidden border border-white/15 bg-black shadow-[0_24px_80px_rgba(144,98,232,0.35)]">
              <video
                ref={videoRef}
                src={project.videoSrc}
                poster={project.coverSrc}
                controls
                playsInline
                autoPlay
                className="w-full h-full object-cover"
              />
            </div>

            <p className="mt-3 text-center text-xs sm:text-sm text-[#D8D1EA]/85 max-w-sm">
              {project.description}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
