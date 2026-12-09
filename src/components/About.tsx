import { motion } from 'framer-motion';
import { profile, projects } from '../data/portfolio';
import { EASE, SectionHeading, Tilt } from './fx';

export default function About() {
  const facts = [
    { k: 'Websites', v: 'Web & mobile experiences', s: 'Responsive websites and custom digital products' },
    { k: 'Applications', v: 'Web & mobile apps', s: 'Useful tools built around real workflows' },
    { k: 'Automation', v: 'AI workflow systems', s: 'Reduce repetitive tasks and manual follow-up' },
    { k: 'Voice AI', v: 'AI voice assistants', s: 'Support, enquiries and appointment journeys' },
    { k: 'Intelligence', v: 'AI chat & support agents', s: 'Helpful answers connected to business knowledge' },
    { k: 'Interactive', v: '3D & custom interfaces', s: 'Purposeful product scenes and experiences' },
  ];
  return (
    <>
      <SectionHeading kicker="The person behind the build" title="About Muhammad Umar" />
      <div className="gutter grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <motion.div initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: EASE }}>
          <p className="font-serif text-3xl italic leading-snug text-bone sm:text-4xl">“{profile.intro}”</p>
          <p className="mt-5 text-sm leading-relaxed text-mist">My approach combines thoughtful design with practical development. The goal is not to add effects for their own sake, but to make every page, interaction and integration contribute to a better experience for the people using it.</p>
          <div className="mt-8 flex flex-wrap gap-2">{profile.interests.map((item) => <span key={item} className="glass rounded-full px-3 py-1.5 text-xs font-medium text-bone">{item}</span>)}</div>
        </motion.div>
        <div className="grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-2 [perspective:1200px]">
          {facts.map((fact, i) => (
            <Tilt key={fact.k} max={5} className="h-full">
              <motion.div className="h-full min-h-[140px] bg-ink-2 p-5 sm:min-h-[156px]" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-smoke">{fact.k}</p>
                <p className="mt-4 text-lg font-semibold text-bone">{fact.v}</p>
                <p className="mt-1 text-xs leading-relaxed text-mist">{fact.s}</p>
              </motion.div>
            </Tilt>
          ))}
        </div>
      </div>
      <div className="gutter mt-10 flex flex-wrap gap-6 border-t border-white/10 pt-6 text-xs text-smoke"><span>{projects.length} featured projects</span><span>Responsive-first development</span><span>Business-focused AI integrations</span></div>
    </>
  );
}
