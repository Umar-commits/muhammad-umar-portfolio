import { motion } from 'framer-motion';
import { EASE, SectionHeading } from './fx';

export default function Testimonial() {
  return (
    <>
      <SectionHeading kicker="Client feedback" title="The Work Matters" />
      <div className="gutter grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="rounded-2xl bg-ink-2 p-6 ring-1 ring-white/10 sm:p-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-crimson-2">Delivery planning</p>
          <p className="mt-4 font-display text-7xl leading-none text-bone">95%</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-mist">Target timeline accuracy for agreed project milestones. This is a planning target, not a verified historical rating.</p>
        </div>
        <motion.figure className="relative overflow-hidden rounded-2xl bg-[linear-gradient(145deg,#26151b,#111116_64%)] p-7 ring-1 ring-white/10 sm:p-10" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: EASE }}>
          <span className="font-serif text-7xl leading-none text-crimson-2">“</span>
          <blockquote className="mt-2 max-w-3xl font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-wide text-bone">I’m very happy with the work.</blockquote>
          <figcaption className="mt-9 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-crimson text-sm font-bold text-white">MF</span>
            <span><strong className="block text-sm text-bone">Miguel Ferreira</strong><span className="mt-1 block text-xs text-mist">Impact Warsaw · Client feedback</span></span>
            <a href="https://impactwarsaw.com" target="_blank" rel="noreferrer" className="ml-auto text-xs font-semibold text-crimson-2 underline decoration-crimson-2/40 underline-offset-4">Impact Warsaw ↗</a>
          </figcaption>
          <p className="mt-5 text-[10px] leading-relaxed text-smoke">The displayed comment is kept to the wording supplied for this portfolio. Add Miguel’s approved full review here if he provides one.</p>
        </motion.figure>
      </div>
    </>
  );
}
