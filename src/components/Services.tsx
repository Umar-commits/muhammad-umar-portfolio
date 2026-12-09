import { motion } from 'framer-motion';
import { CONTACT_OPEN_EVENT } from '../data/portfolio';
import { EASE, SectionHeading } from './fx';

type Plan = {
  number: string;
  name: string;
  label: string;
  price: string;
  suffix: string;
  intro: string;
  bestFor: string;
  outcome: string;
  features: string[];
  featured?: boolean;
};

const plans: Plan[] = [
  {
    number: '01',
    name: 'Business Growth Website',
    label: 'FOUNDATION',
    price: '$1,000',
    suffix: 'starting price',
    intro: 'Turn your online first impression into a clear next step. Get a professional, fast website that explains your offer and helps the right customers reach you.',
    bestFor: 'Businesses that need a credible online presence and a reliable way to generate enquiries.',
    outcome: 'A clearer message. A stronger first impression. More direct ways for customers to take action.',
    features: [
      'Up to 5 thoughtfully structured pages',
      'Custom visual design and mobile-first layouts',
      'Clear service, enquiry and WhatsApp pathways',
      'On-page SEO foundations and analytics setup',
      'Performance, accessibility and browser checks',
      'Launch assistance, handover and clear updates',
    ],
  },
  {
    number: '02',
    name: 'Interactive Growth Experience',
    label: 'INTERACTIVE',
    price: '$2,500',
    suffix: 'starting price',
    intro: 'Make your product or service easier to understand and harder to forget. Combine purposeful 3D, motion and interactive features with a website built to move customers forward.',
    bestFor: 'Brands that need to demonstrate a product, explain a complex offer or stand apart from competitors.',
    outcome: 'A memorable experience that makes your value easier to see, explore and act on.',
    features: [
      'Custom-designed website and responsive page layouts',
      'Purpose-built 3D objects, scenes or product viewers',
      'Interactive animation and guided product storytelling',
      'Advanced UI details and conversion-focused journeys',
      'Selected integrations for forms, bookings or lead capture',
      'Optional AI website assistant or simple lead automation',
      'Optimised 3D assets, load speed and mobile experience',
      'Structured reviews and regular project communication',
    ],
    featured: true,
  },
  {
    number: '03',
    name: 'Premium AI Digital Ecosystem',
    label: 'BESPOKE',
    price: '$10,000',
    suffix: 'starting price · custom scope',
    intro: 'Bring your website, applications and AI workflows together in one connected solution. Automate repetitive work, improve customer support and create digital tools around the way your business operates.',
    bestFor: 'Growing businesses that need more than a website: connected systems, tailored applications and intelligent customer experiences.',
    outcome: 'Less manual work. More connected customer journeys. A digital system built for the next stage of your business.',
    features: [
      'Bespoke multi-page website or web application',
      'Custom web app and cross-platform mobile app development',
      'AI workflow automation for leads and repetitive tasks',
      'AI chat assistants and AI voice agents',
      'CRM, booking, payment, API and third-party integrations',
      'Personalised dashboards, accounts and customer journeys',
      'Advanced 3D features, analytics, security and deployment',
    ],
  },
];

function openContact() {
  window.dispatchEvent(new Event(CONTACT_OPEN_EVENT));
}

export default function Services() {
  return (
    <>
      <SectionHeading kicker="Websites · apps · AI systems" title="Digital That Does More." />
      <div className="gutter grid items-stretch gap-6 xl:grid-cols-3">
        {plans.map((plan, i) => (
          <motion.article
            key={plan.number}
            className={`relative flex h-full flex-col overflow-hidden rounded-2xl p-6 ring-1 sm:p-8 ${plan.featured ? 'bg-[linear-gradient(160deg,#21151b,#15141a_55%)] ring-crimson-2/55 shadow-[0_25px_90px_rgba(229,19,43,0.14)]' : 'bg-ink-2 ring-white/10'}`}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
          >
            {plan.featured && <div className="absolute right-0 top-0 rounded-bl-xl bg-crimson px-4 py-2 text-[9px] font-bold tracking-[0.2em] text-white">FEATURED EXPERIENCE</div>}
            <div className="flex items-center justify-between pr-1">
              <span className="font-display text-3xl text-crimson-2">{plan.number}</span>
              <span className="rounded-full border border-white/15 px-3 py-1 text-[9px] font-bold tracking-[0.2em] text-mist">{plan.label}</span>
            </div>
            <h3 className="mt-7 max-w-[17rem] font-display text-[2rem] leading-[0.95] tracking-wide text-bone sm:text-4xl">{plan.name}</h3>
            <div className="mt-7 flex items-end gap-3">
              <p className="font-display text-5xl leading-none text-bone sm:text-6xl">{plan.price}</p>
              <p className="pb-1 text-[9px] font-bold uppercase tracking-[0.16em] text-crimson-2">{plan.suffix}</p>
            </div>
            <p className="mt-5 min-h-[112px] text-sm leading-[1.8] text-mist">{plan.intro}</p>
            <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.035] p-4">
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-crimson-2">Designed for</p>
              <p className="mt-2 text-xs leading-relaxed text-bone/85">{plan.bestFor}</p>
            </div>
            <div className="my-6 h-px bg-white/10" />
            <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.22em] text-smoke">What’s included</p>
            <ul className="mb-7 space-y-3.5">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-3 text-[12px] leading-relaxed text-bone/85 sm:text-[13px]">
                  <span aria-hidden className="mt-px text-crimson-2">✦</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto border-t border-white/10 pt-5">
              <p className="mb-5 text-xs leading-relaxed text-mist">{plan.outcome}</p>
              <button
                type="button"
                onClick={openContact}
                className={`flex min-h-12 w-full items-center justify-between rounded-md px-5 text-sm font-bold transition ${plan.featured ? 'bg-crimson text-white hover:bg-crimson-2' : 'border border-white/20 text-bone hover:border-crimson-2 hover:bg-white/5'}`}
              >
                Discuss this solution <span aria-hidden>↗</span>
              </button>
            </div>
          </motion.article>
        ))}
      </div>
      <div className="gutter mt-8 grid gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:grid-cols-[0.75fr_1.25fr] sm:items-center sm:p-7">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-crimson-2">Beyond the packages</p>
          <h3 className="mt-2 font-display text-3xl leading-none text-bone">AI, apps & automation</h3>
        </div>
        <p className="text-sm leading-relaxed text-mist">Need an AI assistant that answers customer questions, a voice agent that handles enquiries, an automated lead follow-up, or a web or mobile app for your service? These can be scoped as focused projects or combined into a larger solution. Every build includes clear communication, agreed milestones and regular progress updates.</p>
      </div>
      <p className="gutter mt-5 text-xs leading-relaxed text-smoke">Prices are starting points, not one-size-fits-all quotes. Final scope depends on pages, app features, AI usage, integrations, content, 3D assets and external service costs. A clear proposal is provided before work begins.</p>
    </>
  );
}
