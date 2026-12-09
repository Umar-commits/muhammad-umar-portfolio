import { useEffect, useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { CONTACT_OPEN_EVENT, sectionMeta, type SectionId } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { SeriesMark } from './Poster';
import { EASE } from './fx';

export default function Navbar({ order }: { order: SectionId[] }) {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [active, setActive] = useState<string>('top');
  const { scrollTo } = useSmoothScroll();

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 30);
    setHidden(y > 400 && y > prev && !mobileNav);
  });

  useEffect(() => {
    const ids = ['top', ...order];
    const io = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [order]);

  const go = (id: string) => {
    setMobileNav(false);
    if (id === 'contact') {
      window.dispatchEvent(new Event(CONTACT_OPEN_EVENT));
      return;
    }
    scrollTo(`#${id}`, { offset: id === 'top' ? 0 : -64 });
  };
  return (
    <motion.header className="fixed inset-x-0 top-0 z-[60]" animate={{ y: hidden ? '-100%' : '0%' }} transition={{ duration: 0.4, ease: EASE }}>
      <div className={`gutter flex h-16 items-center justify-between gap-6 transition-[background,backdrop-filter] duration-500 md:h-[72px] ${solid || mobileNav ? 'bg-ink/85 backdrop-blur-xl' : 'bg-gradient-to-b from-black/70 to-transparent'}`}>
        <button type="button" onClick={() => go('top')} className="text-xl" aria-label="Back to top"><SeriesMark /></button>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Portfolio sections">
          <NavLink label="Home" active={active === 'top'} onClick={() => go('top')} />
          {order.map((id) => <NavLink key={id} label={sectionMeta[id].nav} active={active === id} onClick={() => go(id)} />)}
        </nav>
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => go('contact')} className="hidden rounded-full border border-white/20 px-4 py-2 text-[10px] font-bold tracking-[0.15em] text-bone transition hover:border-crimson-2 hover:text-crimson-2 sm:block">LET’S BUILD</button>
          <button type="button" onClick={() => setMobileNav((value) => !value)} aria-expanded={mobileNav} aria-label="Toggle navigation" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-bone lg:hidden">{mobileNav ? '✕' : '☰'}</button>
        </div>
      </div>
      {mobileNav && <nav className="gutter flex flex-col gap-4 border-t border-white/10 bg-ink/95 py-6 backdrop-blur-xl lg:hidden"><button onClick={() => go('top')} className="text-left text-sm text-bone">Home</button>{order.map((id) => <button key={id} onClick={() => go(id)} className="text-left text-sm text-bone">{sectionMeta[id].nav}</button>)}<button onClick={() => go('contact')} className="text-left text-sm font-bold text-crimson-2">Let’s Build ↗</button></nav>}
    </motion.header>
  );
}

function NavLink({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return <button type="button" onClick={onClick} className={`relative py-2 text-[10px] font-bold uppercase tracking-[0.17em] transition ${active ? 'text-bone' : 'text-mist hover:text-bone'}`}>{label}{active && <motion.span layoutId="nav-active" className="absolute inset-x-0 -bottom-px h-px bg-crimson-2" />}</button>;
}
