import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { CONTACT_OPEN_EVENT, profile } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE, Magnetic, Particles } from './fx';
import { SeriesMark } from './Poster';

export default function FinalCTA({ onReplay }: { onReplay: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const [contactOpen, setContactOpen] = useState(false);
  useScrollLock(contactOpen);

  useEffect(() => {
    const openContact = () => setContactOpen(true);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setContactOpen(false);
    };
    window.addEventListener(CONTACT_OPEN_EVENT, openContact);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener(CONTACT_OPEN_EVENT, openContact);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.2'] });
  const opacity = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);

  return (
    <>
      <section id="contact" ref={ref} className="relative flex min-h-[90svh] flex-col items-center justify-center overflow-hidden px-4 py-24 text-center">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_60%,rgba(229,19,43,0.2),transparent_70%)]" />
        <Particles count={32} />
        <motion.p className="relative mb-6 text-[10px] font-bold uppercase tracking-[0.5em] text-crimson-2" style={{ opacity }}>The Next Project</motion.p>
        <motion.h2 className="relative font-display leading-[0.85] text-bone" style={{ fontSize: 'clamp(3.6rem, 13vw, 11rem)', opacity }}>LET’S BUILD<br /><span className="text-outline">SOMETHING GREAT.</span></motion.h2>
        <motion.div className="relative mt-10" style={{ opacity }}>
          <p className="font-sans text-2xl font-semibold tracking-[0.12em] text-bone sm:text-3xl">{profile.displayName.toUpperCase()}</p>
          <p className="mt-2 text-xs font-semibold tracking-[0.3em] text-mist">{profile.role.toUpperCase()}</p>
        </motion.div>
        <div className="relative mt-9 flex flex-wrap justify-center gap-3">
          <Magnetic>
            <button
              type="button"
              aria-haspopup="dialog"
              aria-expanded={contactOpen}
              onClick={() => setContactOpen(true)}
              className="flex min-h-12 items-center gap-2 rounded-md bg-crimson px-7 text-sm font-bold text-white shadow-[0_0_45px_rgba(229,19,43,0.35)] transition hover:bg-crimson-2"
            >
              Start a conversation <span aria-hidden>↗</span>
            </button>
          </Magnetic>
          <Magnetic><button type="button" onClick={onReplay} className="glass flex min-h-12 items-center gap-2 rounded-md px-6 text-sm font-semibold text-bone transition hover:bg-white/10">↺ Replay opening</button></Magnetic>
        </div>
        <footer className="absolute inset-x-0 bottom-0 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center">
          <div className="mb-2 text-base"><SeriesMark /></div>
          <p className="text-[11px] leading-relaxed text-smoke">© {new Date().getFullYear()} {profile.displayName}. A personal portfolio by Muhammad Umar.</p>
        </footer>
      </section>

      {/* Render outside the section so overflow/transform effects cannot clip the dialog. */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {contactOpen && (
            <motion.div
            key="contact-overlay"
            className="fixed inset-0 z-[300] flex items-center justify-center bg-[#050507]/90 px-4 py-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) setContactOpen(false);
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="contact-dialog-title"
              aria-describedby="contact-dialog-description"
              className="relative w-full max-w-md rounded-2xl border border-white/15 bg-[#15141a] p-6 text-left shadow-[0_30px_100px_rgba(0,0,0,0.75)] sm:p-8"
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EASE }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                autoFocus
                aria-label="Close contact options"
                onClick={() => setContactOpen(false)}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-lg text-mist transition hover:border-crimson-2 hover:text-white"
              >
                ×
              </button>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-crimson-2">Get in touch</p>
              <h3 id="contact-dialog-title" className="mt-3 pr-8 font-display text-4xl leading-none text-bone">LET’S TALK ABOUT YOUR PROJECT.</h3>
              <p id="contact-dialog-description" className="mt-3 max-w-sm text-sm leading-relaxed text-mist">Choose the channel that works best for you. I’ll get back to you as soon as possible.</p>
              <div className="mt-7 grid gap-3">
                <a href={profile.whatsappUrl} target="_blank" rel="noopener noreferrer" className="group flex min-h-[68px] items-center justify-between rounded-xl border border-white/15 bg-white/[0.025] px-4 py-3 text-bone transition hover:border-crimson-2/70 hover:bg-white/[0.06]">
                  <span><strong className="block text-sm">WhatsApp</strong><span className="mt-1 block text-xs text-mist">{profile.whatsappNumber}</span></span>
                  <span aria-hidden className="text-xl text-crimson-2 transition-transform group-hover:translate-x-1">↗</span>
                </a>
                <a href={profile.instagramUrl} target="_blank" rel="noopener noreferrer" className="group flex min-h-[68px] items-center justify-between rounded-xl border border-white/15 bg-white/[0.025] px-4 py-3 text-bone transition hover:border-crimson-2/70 hover:bg-white/[0.06]">
                  <span><strong className="block text-sm">Instagram</strong><span className="mt-1 block text-xs text-mist">@{profile.instagramHandle}</span></span>
                  <span aria-hidden className="text-xl text-crimson-2 transition-transform group-hover:translate-x-1">↗</span>
                </a>
                <a href={`mailto:${profile.email}?subject=${encodeURIComponent('Project enquiry')}`} className="group flex min-h-[68px] items-center justify-between rounded-xl border border-white/15 bg-white/[0.025] px-4 py-3 text-bone transition hover:border-crimson-2/70 hover:bg-white/[0.06]">
                  <span><strong className="block text-sm">Gmail</strong><span className="mt-1 block text-xs text-mist">{profile.email}</span></span>
                  <span aria-hidden className="text-xl text-crimson-2 transition-transform group-hover:translate-x-1">↗</span>
                </a>
              </div>
              <p className="mt-5 text-center text-[10px] uppercase tracking-[0.16em] text-smoke">Clear communication · Agreed milestones · Thoughtful delivery</p>
            </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
