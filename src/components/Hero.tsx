import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { profile, projects, type ProfileId } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { EASE, Magnetic, Particles } from './fx';
import { SeriesMark } from './Poster';

export default function Hero({ onPlay }: { onPlay: () => void; onResume: () => void; profileId: ProfileId }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const photoOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);

  return (
    <section id="top" ref={ref} className="relative min-h-[100svh] overflow-hidden">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(55%_60%_at_80%_35%,rgba(229,19,43,0.22),transparent_70%)]" />
      <div aria-hidden className="absolute bottom-[-25%] left-[-12%] h-[70vh] w-[55vw] rounded-full bg-[radial-gradient(closest-side,rgba(65,45,100,0.22),transparent)] blur-2xl" />
      <Particles className="z-[1]" />
      <motion.div className="absolute inset-y-16 right-[3vw] z-[2] hidden w-[40vw] max-w-[560px] overflow-hidden rounded-[44%_44%_22px_22px] border border-white/15 bg-[#d9d6ce] shadow-[0_40px_100px_rgba(0,0,0,0.55)] lg:block" style={{ y: photoY, opacity: photoOpacity }}>
        <img src={profile.portrait.src} alt={profile.portrait.alt} className="h-full w-full object-cover object-[50%_22%]" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-white/5" />
        <div className="absolute inset-x-7 bottom-6 flex justify-between text-[9px] font-bold tracking-[0.25em] text-white/80"><span>MUHAMMAD UMAR</span><span>AI & DIGITAL SOLUTIONS</span></div>
      </motion.div>
      <motion.div className="absolute inset-x-0 top-16 z-[2] mx-auto h-[36svh] w-[min(68vw,310px)] overflow-hidden rounded-t-[46%] border border-white/15 bg-[#d9d6ce] shadow-[0_25px_70px_rgba(0,0,0,0.45)] lg:hidden" style={{ y: photoY, opacity: photoOpacity }}>
        <img src={profile.portrait.src} alt={profile.portrait.alt} className="h-full w-full object-cover object-[50%_22%]" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-white/5" />
      </motion.div>
      <motion.div className="gutter relative z-[4] flex min-h-[100svh] flex-col justify-end pb-14 pt-[42svh] sm:pb-20 lg:max-w-[51vw] lg:justify-center lg:pb-0 lg:pt-20" style={{ y: textY }}>
        <div className="mb-5 text-lg"><SeriesMark /></div>
        <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.32em] text-crimson-2">AI & digital solutions · Built around your business</p>
        <h1 className="font-display leading-[0.84] tracking-[0.01em] text-bone" style={{ fontSize: 'clamp(3.7rem, 9.5vw, 8.4rem)' }}>
          <span className="shimmer-text">MUHAMMAD</span><br /><span className="text-outline">UMAR.</span>
        </h1>
        <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.3em] text-mist sm:text-xs">{profile.tagline.join('  ·  ')}</p>
        <p className="mt-4 max-w-md text-xs leading-relaxed text-bone/80 sm:text-sm">{profile.intro}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Magnetic><button type="button" onClick={() => scrollTo('#originals')} className="flex min-h-12 items-center gap-2 rounded-md bg-bone px-6 text-sm font-bold text-ink transition hover:bg-white">Explore Projects <span>↘</span></button></Magnetic>
          <Magnetic><button type="button" onClick={() => scrollTo('#services')} className="glass flex min-h-12 items-center gap-2 rounded-md px-6 text-sm font-semibold text-bone transition hover:bg-white/15">View Packages <span>↗</span></button></Magnetic>
          <button type="button" onClick={onPlay} className="flex min-h-12 items-center gap-2 px-3 text-xs font-bold uppercase tracking-[0.14em] text-mist transition hover:text-bone">↺ Replay Intro</button>
        </div>
        <div className="mt-11 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-5 text-xs text-mist">
          <span><b className="font-display text-2xl text-bone">{projects.length}</b><span className="ml-2">Featured projects</span></span>
          <span><b className="font-display text-2xl text-bone">3</b><span className="ml-2">Service packages</span></span>
          <span><b className="font-display text-2xl text-bone">AI</b><span className="ml-2">Intelligent workflows & assistants</span></span>
        </div>
      </motion.div>
      <div className="absolute inset-x-0 bottom-0 z-[3] h-32 bg-gradient-to-t from-ink to-transparent lg:hidden" />
      <div className="absolute inset-x-0 bottom-5 z-[5] flex justify-center text-[9px] font-bold tracking-[0.3em] text-smoke">SCROLL TO EXPLORE ↓</div>
    </section>
  );
}
