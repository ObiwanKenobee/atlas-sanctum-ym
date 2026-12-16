import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowUpRight, BookOpen, Database, Leaf, ShieldCheck } from 'lucide-react'
import AtlasDonate from '@/components/atlas-donate'
import AtlasObservatoryDemo from '@/components/atlas-observatory-demo'
import AtlasOperatingCycle from '@/components/atlas-operating-cycle'
import AtlasSiteHeader from '@/components/atlas-site-header'
import PilotTrigger from '@/components/pilot-trigger'

function SectionLabel({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={'mb-5 flex items-center gap-3 font-mono text-[9px] font-semibold uppercase tracking-[0.22em] ' + (light ? 'text-[#d8c28f]' : 'text-[#a07837]')}>
      <span className="h-px w-7 bg-current" />
      {children}
    </p>
  )
}

const solutionCards = [
  {
    number: '01',
    title: 'Water and climate resilience',
    description: 'Connect local conditions, water infrastructure, climate evidence and service priorities.',
    href: '/solutions/water-climate-resilience',
    tag: 'Place-based intelligence',
  },
  {
    number: '02',
    title: 'Agriculture and food systems',
    description: 'Bring land, livelihoods, production, market and ecological evidence into view.',
    href: '/solutions/agriculture-food-systems',
    tag: 'Regenerative livelihoods',
  },
  {
    number: '03',
    title: 'Programme accountability',
    description: 'Trace commitments, resources, implementation evidence and verified outcomes.',
    href: '/solutions/programme-grant-accountability',
    tag: 'Evidence and delivery',
  },
  {
    number: '04',
    title: 'Humanitarian coordination',
    description: 'Support shared situational awareness, responsible coordination and accountable response.',
    href: '/humanitarian',
    tag: 'Human-centred coordination',
  },
]

const trustPrinciples = [
  ['Evidence before assertion', 'Distinguish observed information, assumptions, analysis and hypotheses.'],
  ['Authorization before action', 'Keep consequential decisions with accountable human authorities.'],
  ['Verification before impact claims', 'Connect commitments to measurable indicators and inspectable results.'],
  ['Dignity before optimization', 'Protect agency, privacy and fair treatment in the design of every workflow.'],
]

export default function AtlasSite() {
  return (
    <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[#d8c28f] focus:px-4 focus:py-3 focus:text-[#17382d]">Skip to main content</a>
    <main className="min-h-screen overflow-x-clip bg-[#f7f3ea] text-[#17382d]">
      <section className="relative isolate bg-[#17382d] text-[#f7f0df]">
        <div className="absolute inset-0 -z-20 bg-[url('/atlas-landscape.png')] bg-cover bg-center opacity-30" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102a21] via-[#17382d]/95 to-[#17382d]/70" />
        <AtlasSiteHeader />

        <div id="main-content" className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-20 sm:pt-24 lg:grid-cols-[1.02fr_0.98fr] lg:px-10 lg:pb-28 lg:pt-24">
          <div className="max-w-2xl">
            <SectionLabel light>Regenerative intelligence infrastructure</SectionLabel>
            <h1 className="font-serif text-5xl font-light leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-7xl xl:text-[5.4rem]">
              Intelligence for a <em className="text-[#d8c28f]">more flourishing</em> world.
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-[#d1d9d0] sm:text-lg">
              Connect real-world evidence, institutional knowledge and responsible decisions through an open intelligence infrastructure built for human flourishing.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="#observatory" className="inline-flex items-center gap-3 bg-[#d8c28f] px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#17382d] transition-colors hover:bg-[#ead8a8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Explore the Observatory <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
              <Link href="/workspace" className="inline-flex items-center gap-3 border border-[#95a99c] px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#f7f0df] transition-colors hover:border-[#d8c28f] hover:text-[#d8c28f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Open workspace <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-[#60796b]/70 pt-5">
              <div><p className="font-serif text-xl text-[#f7f0df] sm:text-2xl">Evidence</p><p className="mt-1 text-[9px] uppercase tracking-[0.12em] text-[#aebbb0]">Traceable sources</p></div>
              <div><p className="font-serif text-xl text-[#f7f0df] sm:text-2xl">Decisions</p><p className="mt-1 text-[9px] uppercase tracking-[0.12em] text-[#aebbb0]">Human authority</p></div>
              <div><p className="font-serif text-xl text-[#f7f0df] sm:text-2xl">Outcomes</p><p className="mt-1 text-[9px] uppercase tracking-[0.12em] text-[#aebbb0]">Verified learning</p></div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[590px]">
            <div className="absolute -inset-5 rounded-full bg-[#d8c28f]/10 blur-3xl" />
            <div className="relative overflow-hidden border border-[#718477]/70 bg-[#102a21]/90 shadow-[0_32px_90px_rgba(0,0,0,0.32)] backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-[#496456] px-5 py-4">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.17em] text-[#d8c28f]">Atlas intelligence / preview</p>
                  <p className="mt-1 text-xs text-[#d1d9d0]">A connected decision environment</p>
                </div>
                <span className="border border-[#668073] px-2 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-[#c2cec4]">Sample view</span>
              </div>
              <div className="grid grid-cols-[82px_1fr] sm:grid-cols-[112px_1fr]">
                <div className="border-r border-[#496456] bg-[#0c231b] p-3 sm:p-4">
                  <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-[#829688]">Workspace</p>
                  {['Places', 'Evidence', 'Analysis', 'Decisions', 'Outcomes'].map((item, index) => (
                    <div key={item} className={'mt-3 border-l-2 py-1 pl-2 text-[9px] sm:text-[10px] ' + (index === 2 ? 'border-[#d8c28f] text-[#f7f0df]' : 'border-[#496456] text-[#829688]')}>{item}</div>
                  ))}
                </div>
                <div className="p-3 sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-[8px] uppercase tracking-[0.13em] text-[#d8c28f]">Decision context</p>
                    <span className="text-[8px] text-[#9caea1]">Illustrative interface</span>
                  </div>
                  <h2 className="mt-3 font-serif text-xl font-light text-[#f7f0df] sm:text-2xl">Water resilience priorities</h2>
                  <p className="mt-2 text-[9px] leading-relaxed text-[#aebbb0] sm:text-[10px]">A sample view of how evidence, alternatives and decision status can be connected.</p>
                  <div className="mt-5 grid grid-cols-2 gap-2">
                    <div className="border border-[#496456] bg-[#17382d] p-3">
                      <p className="font-mono text-[8px] uppercase text-[#91a397]">Evidence status</p>
                      <p className="mt-2 text-xs text-[#f7f0df]">Needs review</p>
                    </div>
                    <div className="border border-[#496456] bg-[#17382d] p-3">
                      <p className="font-mono text-[8px] uppercase text-[#91a397]">Decision owner</p>
                      <p className="mt-2 text-xs text-[#f7f0df]">Not assigned</p>
                    </div>
                  </div>
                  <div className="mt-3 border border-[#496456] p-3">
                    <div className="flex items-center justify-between"><p className="font-mono text-[8px] uppercase tracking-[0.12em] text-[#d8c28f]">Decision pathway</p><span className="text-[8px] text-[#91a397]">6 stages</span></div>
                    <div className="mt-3 grid grid-cols-5 gap-1">
                      {['01', '02', '03', '04', '05', '06'].map((step, index) => <div key={step} className="text-center"><div className={'h-1.5 ' + (index < 3 ? 'bg-[#b59451]' : 'bg-[#496456]')} /><p className="mt-2 font-mono text-[7px] text-[#9caea1]">{step}</p></div>)}
                    </div>
                  </div>
                  <p className="mt-4 font-mono text-[8px] uppercase tracking-[0.11em] text-[#819587]">Evidence → judgment → accountable action</p>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-[#496456] bg-[#0c231b] px-4 py-3">
                <span className="text-[8px] uppercase tracking-[0.12em] text-[#91a397]">Human review remains required</span>
                <ShieldCheck aria-hidden="true" className="size-4 text-[#d8c28f]" />
              </div>
            </div>
            <p className="mt-3 text-center font-mono text-[8px] uppercase tracking-[0.14em] text-[#aebbb0]">Illustrative product preview · Not a live data feed</p>
          </div>
        </div>
        <div className="border-t border-[#496456] bg-[#102a21]/80 px-5 py-4 lg:px-10">
          <div className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-3 sm:gap-8">
            <p className="text-[10px] uppercase tracking-[0.12em] text-[#b9c7bc]">Open and interoperable foundations</p>
            <p className="text-[10px] uppercase tracking-[0.12em] text-[#b9c7bc]">Human-governed decision workflows</p>
            <p className="text-[10px] uppercase tracking-[0.12em] text-[#b9c7bc]">Evidence-linked verification</p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:px-10 lg:py-28">
        <div>
          <SectionLabel>The institutional challenge</SectionLabel>
          <h2 className="max-w-md font-serif text-4xl font-light leading-[1.04] tracking-[-0.035em] sm:text-5xl">The work is not short on data. It is short on connection.</h2>
        </div>
        <div className="max-w-2xl">
          <p className="text-xl font-light leading-relaxed text-[#455148] sm:text-2xl">Evidence lives in one system. Resources in another. Decisions in meetings. Outcomes in reports that arrive too late.</p>
          <p className="mt-6 text-sm leading-relaxed text-[#687168]">Atlas is being built to connect those fragments into a traceable operating picture, helping institutions move from fragmented information toward responsible, evidence-informed action.</p>
          <div className="mt-9 grid gap-5 border-t border-[#c9c2b1] pt-6 sm:grid-cols-3">
            <div><p className="font-serif text-3xl">01</p><p className="mt-2 text-xs leading-relaxed text-[#687168]">Fragmented evidence creates blind spots.</p></div>
            <div><p className="font-serif text-3xl">02</p><p className="mt-2 text-xs leading-relaxed text-[#687168]">Unclear authority delays responsible action.</p></div>
            <div><p className="font-serif text-3xl">03</p><p className="mt-2 text-xs leading-relaxed text-[#687168]">Weak feedback loops hide what actually worked.</p></div>
          </div>
        </div>
      </section>

      <section id="engine" className="border-y border-[#d4cebd] bg-[#efe9dc] px-5 py-20 sm:py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 grid gap-6 lg:grid-cols-[1fr_0.65fr] lg:items-end">
            <div>
              <SectionLabel>The Atlas operating engine</SectionLabel>
              <h2 className="max-w-2xl font-serif text-4xl font-light leading-[1.04] tracking-[-0.035em] sm:text-5xl">From observation to verified learning.</h2>
            </div>
            <p className="max-w-lg text-sm leading-relaxed text-[#687168]">Every consequential recommendation should remain connected to its evidence, its decision authority, and the outcomes it produces. Explore the stages of the operating model.</p>
          </div>
          <AtlasOperatingCycle />
        </div>
      </section>

      <section id="observatory" className="px-5 py-20 sm:py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 grid gap-6 lg:grid-cols-[1fr_0.65fr] lg:items-end">
            <div>
              <SectionLabel>Atlas Observatory</SectionLabel>
              <h2 className="max-w-2xl font-serif text-4xl font-light leading-[1.04] tracking-[-0.035em] sm:text-5xl">Explore how a decision takes shape.</h2>
            </div>
            <p className="max-w-lg text-sm leading-relaxed text-[#687168]">A guided, illustrative environment for exploring place context, evidence summaries, intervention choices and the human responsibilities that remain essential.</p>
          </div>
          <AtlasObservatoryDemo />
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="max-w-2xl text-xs leading-relaxed text-[#687168]">The Observatory demonstrates the intended workflow. Real deployments require approved data sources, locally validated context and appropriate institutional authorization.</p>
            <Link href="/observatory" className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8b682c] hover:text-[#17382d]">Explore the Observatory <ArrowUpRight aria-hidden="true" className="size-3.5" /></Link>
          </div>
        </div>
      </section>

      <section id="platform" className="border-y border-[#d4cebd] bg-[#f0ecdf] px-5 py-20 sm:py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <SectionLabel>Designed around institutional roles</SectionLabel>
              <h2 className="max-w-md font-serif text-4xl font-light leading-[1.04] tracking-[-0.035em] sm:text-5xl">One connected system. Clear responsibility at every stage.</h2>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#687168]">Atlas brings together people who hold evidence, exercise authority, coordinate implementation and live with the consequences of decisions.</p>
            </div>
            <div className="grid gap-px border border-[#d4cebd] bg-[#d4cebd] sm:grid-cols-2">
              <article className="bg-[#f7f3ea] p-6 sm:p-7">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#a07837]">01 / Analyst</p>
                <h3 className="mt-8 font-serif text-2xl">Build the evidence brief.</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#687168]">Collect observations, attach sources, record uncertainty and make the baseline visible before recommendations begin.</p>
                <p className="mt-6 text-[9px] font-semibold uppercase tracking-[0.13em] text-[#8b682c]">Evidence and provenance</p>
              </article>
              <article className="bg-[#f7f3ea] p-6 sm:p-7">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#a07837]">02 / Authorizer</p>
                <h3 className="mt-8 font-serif text-2xl">Make authority legible.</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#687168]">Compare alternatives, document conflicts, set conditions and approve only what the evidence and mandate support.</p>
                <p className="mt-6 text-[9px] font-semibold uppercase tracking-[0.13em] text-[#8b682c]">Scope and accountability</p>
              </article>
              <article className="bg-[#f7f3ea] p-6 sm:p-7">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#a07837]">03 / Implementer</p>
                <h3 className="mt-8 font-serif text-2xl">Coordinate delivery.</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#687168]">Translate approved commitments into assigned work, milestones, receipts and records of what actually happened.</p>
                <p className="mt-6 text-[9px] font-semibold uppercase tracking-[0.13em] text-[#8b682c]">Commitments and execution</p>
              </article>
              <article className="bg-[#f7f3ea] p-6 sm:p-7">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#a07837]">04 / Community</p>
                <h3 className="mt-8 font-serif text-2xl">See and respond.</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#687168]">Make decisions, feedback channels, grievances and outcome claims understandable to the people affected.</p>
                <p className="mt-6 text-[9px] font-semibold uppercase tracking-[0.13em] text-[#8b682c]">Feedback and appeal</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section id="solutions" className="bg-[#17382d] px-5 py-20 text-[#f7f0df] sm:py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <SectionLabel light>Where the engine can serve</SectionLabel>
              <h2 className="max-w-2xl font-serif text-4xl font-light leading-[1.04] tracking-[-0.035em] sm:text-5xl">Shared intelligence for complex public-interest work.</h2>
            </div>
            <Link href="/solutions" className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#d8c28f] hover:text-white">All solutions <ArrowUpRight aria-hidden="true" className="size-3.5" /></Link>
          </div>
          <div className="grid gap-px border border-[#557063] bg-[#557063] sm:grid-cols-2 lg:grid-cols-4">
            {solutionCards.map((solution) => (
              <Link key={solution.number} href={solution.href} className="group flex min-h-[270px] flex-col bg-[#17382d] p-6 transition-colors hover:bg-[#214637] sm:p-7">
                <span className="font-mono text-[9px] text-[#d8c28f]">{solution.number} / {solution.tag}</span>
                <h3 className="mt-12 font-serif text-2xl font-light leading-tight text-[#f7f0df]">{solution.title}</h3>
                <p className="mt-4 text-xs leading-relaxed text-[#bdc9bf]">{solution.description}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-7 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#d8c28f]">Explore solution <ArrowUpRight aria-hidden="true" className="size-3 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="trust" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:px-10 lg:py-28">
        <div>
          <SectionLabel>Trust and governance</SectionLabel>
          <h2 className="max-w-md font-serif text-4xl font-light leading-[1.04] tracking-[-0.035em] sm:text-5xl">Intelligence that can be inspected, challenged and corrected.</h2>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#687168]">Trust is not a badge. It is a property of the evidence, authority, safeguards and learning built into each workflow.</p>
        </div>
        <div className="border-t border-[#c9c2b1]">
          {trustPrinciples.map(([title, description], index) => (
            <div key={title} className="grid gap-3 border-b border-[#c9c2b1] py-5 sm:grid-cols-[42px_0.8fr_1.2fr] sm:items-center">
              <span className="font-mono text-[10px] text-[#a07837]">0{index + 1}</span>
              <h3 className="font-serif text-xl">{title}</h3>
              <p className="text-xs leading-relaxed text-[#687168]">{description}</p>
            </div>
          ))}
          <Link href="/governance" className="mt-6 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8b682c] hover:text-[#17382d]">Read governance principles <ArrowUpRight aria-hidden="true" className="size-3.5" /></Link>
        </div>
      </section>

      <section id="commons" className="border-y border-[#d4cebd] bg-[#efe9dc] px-5 py-20 sm:py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-7 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div>
              <SectionLabel>Research and open-source commons</SectionLabel>
              <h2 className="max-w-2xl font-serif text-4xl font-light leading-[1.04] tracking-[-0.035em] sm:text-5xl">Build knowledge that remains useful beyond one project.</h2>
            </div>
            <p className="max-w-lg text-sm leading-relaxed text-[#687168]">Explore the methods, research and open foundations behind Atlas. The commons is a place to inspect the work, contribute improvements and collaborate on practical problems.</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <Link href="/research" className="group border border-[#c9c2b1] bg-[#f7f3ea] p-6 transition-colors hover:border-[#a07837]">
              <BookOpen aria-hidden="true" className="size-5 text-[#a07837]" />
              <h3 className="mt-7 font-serif text-2xl">Research and methods</h3>
              <p className="mt-3 text-xs leading-relaxed text-[#687168]">Read research questions, evidence methods, field notes and implementation learning.</p>
              <span className="mt-7 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#8b682c]">Explore research <ArrowUpRight aria-hidden="true" className="size-3" /></span>
            </Link>
            <Link href="/community/open-source-projects" className="group border border-[#c9c2b1] bg-[#f7f3ea] p-6 transition-colors hover:border-[#a07837]">
              <Database aria-hidden="true" className="size-5 text-[#a07837]" />
              <h3 className="mt-7 font-serif text-2xl">Open-source infrastructure</h3>
              <p className="mt-3 text-xs leading-relaxed text-[#687168]">Inspect the repository, architecture, technical principles and opportunities to contribute.</p>
              <span className="mt-7 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#8b682c]">Explore the commons <ArrowUpRight aria-hidden="true" className="size-3" /></span>
            </Link>
            <Link href="/research/pilots" className="group border border-[#c9c2b1] bg-[#f7f3ea] p-6 transition-colors hover:border-[#a07837]">
              <Leaf aria-hidden="true" className="size-5 text-[#a07837]" />
              <h3 className="mt-7 font-serif text-2xl">Field learning and pilots</h3>
              <p className="mt-3 text-xs leading-relaxed text-[#687168]">Explore practical pilot pathways, implementation questions and approaches to verification.</p>
              <span className="mt-7 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#8b682c]">Explore pilot pathways <ArrowUpRight aria-hidden="true" className="size-3" /></span>
            </Link>
          </div>
        </div>
      </section>

      <section id="partnerships" className="bg-[#d8c28f] px-5 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <SectionLabel>Institutional engagement</SectionLabel>
            <h2 className="max-w-3xl font-serif text-4xl font-light leading-[1.02] tracking-[-0.04em] sm:text-6xl">Bring us a difficult decision.</h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#3e5144]">Start with a real problem, the people affected and the decision that needs better evidence or coordination. We can explore whether an Atlas pilot is appropriate.</p>
          </div>
          <div className="flex flex-col items-start gap-3">
            <PilotTrigger variant="dark" label="Discuss an institutional pilot" />
            <Link href="mailto:hello@atlassanctum.org" className="text-xs text-[#17382d] underline decoration-[#8b682c] underline-offset-4">Or email hello@atlassanctum.org</Link>
          </div>
        </div>
      </section>

      <AtlasDonate />

      <footer className="bg-[#102a21] px-5 py-12 text-[#b9c0b5] lg:px-10 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:gap-16">
          <div>
            <Link href="/" className="inline-flex items-center gap-3 text-[#f7f0df]">
              <span className="grid size-9 place-items-center border border-[#b59451]"><span className="size-4 rotate-45 border border-[#d8c28f]" /></span>
              <span className="font-serif text-lg tracking-[0.16em]">ATLAS <span className="font-sans text-[9px] tracking-[0.22em]">SANCTUM</span></span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed">Open, evidence-led intelligence infrastructure for accountable decisions and human flourishing.</p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#91a397]">Rooted in Christ. Guided by stewardship. Built in service of human flourishing.</p>
          </div>
          <nav aria-label="Footer platform navigation">
            <p className="mb-5 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-[#d8c28f]">Platform</p>
            <div className="flex flex-col items-start gap-3 text-sm">
              <Link href="/platform" className="hover:text-white">Platform overview</Link>
              <Link href="/observatory" className="hover:text-white">Observatory</Link>
              <Link href="/projects" className="hover:text-white">Projects</Link>
              <Link href="/evidence" className="hover:text-white">Evidence</Link>
              <Link href="/decisions" className="hover:text-white">Decisions</Link>
              <Link href="/verification" className="hover:text-white">Verification</Link>
              <Link href="/workspace" className="hover:text-white">Workspace</Link>
            </div>
          </nav>
          <div>
            <p className="mb-5 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-[#d8c28f]">Connect</p>
            <p className="max-w-sm text-sm leading-relaxed text-[#d0d5cd]">Explore the work, contribute to the commons or start a conversation about a pilot.</p>
            <div className="mt-6 flex flex-col items-start gap-4">
              <Link href="/community/open-source-projects" className="inline-flex items-center gap-2 text-sm hover:text-white">Build in the open <ArrowUpRight aria-hidden="true" className="size-3.5" /></Link>
              <Link href="mailto:hello@atlassanctum.org" className="text-sm hover:text-white">hello@atlassanctum.org</Link>
              <Link href="https://github.com/ObiwanKenobee/atlas-sanctum-ym" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm hover:text-white">GitHub repository <ArrowUpRight aria-hidden="true" className="size-3.5" /></Link>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-3 border-t border-[#315044] pt-5 text-[9px] leading-relaxed sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p>© {new Date().getFullYear()} Atlas Sanctum</p>
            <p className="mt-2 max-w-xl text-[#91a397]">Demonstrations may use clearly labelled sample data. We do not claim outcomes without evidence.</p>
          </div>
          <p className="font-mono uppercase tracking-[0.14em] text-[#d8c28f]">Built in the open, for the common good.</p>
        </div>
      </footer>
    </main>
  )
}
