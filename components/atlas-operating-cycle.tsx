'use client'

import { useState } from 'react'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'

const stages = [
  {
    number: '01',
    name: 'Observe',
    title: 'Begin with a more honest picture of the place.',
    description: 'Bring field observations, administrative records, geospatial context and community knowledge into a traceable picture of current conditions.',
    inputs: 'Places, observations, source records',
    output: 'A contextualized evidence register',
    safeguard: 'Source provenance and data freshness',
  },
  {
    number: '02',
    name: 'Understand',
    title: 'Make the forces, gaps and uncertainty visible.',
    description: 'Compare evidence, identify conflicting accounts, document assumptions and distinguish observed facts from interpretation.',
    inputs: 'Evidence, research and local context',
    output: 'A transparent problem and evidence brief',
    safeguard: 'Uncertainty and conflicting evidence',
  },
  {
    number: '03',
    name: 'Recommend',
    title: 'Evaluate options before committing resources.',
    description: 'Compare interventions against costs, feasibility, risks, distributional effects and the outcomes that matter to affected communities.',
    inputs: 'Problem brief, constraints and alternatives',
    output: 'An explainable set of options',
    safeguard: 'Trade-offs and model limitations',
  },
  {
    number: '04',
    name: 'Authorize',
    title: 'Keep responsibility with legitimate decision-makers.',
    description: 'Record who has authority, what was approved, why it was approved and which conditions must be met before action begins.',
    inputs: 'Options, mandate and decision criteria',
    output: 'A versioned decision record',
    safeguard: 'Human approval and accountability',
  },
  {
    number: '05',
    name: 'Execute',
    title: 'Connect an approved decision to coordinated work.',
    description: 'Translate commitments into accountable owners, milestones, resources, evidence of delivery and community feedback.',
    inputs: 'Approved decisions and implementation plans',
    output: 'Assigned actions and delivery records',
    safeguard: 'Role-based access and audit history',
  },
  {
    number: '06',
    name: 'Verify & learn',
    title: 'Compare what happened with what was promised.',
    description: 'Track indicators, document observed outcomes, assess independent verification and carry lessons into the next decision.',
    inputs: 'Baselines, indicators and delivery evidence',
    output: 'A verified outcome and learning record',
    safeguard: 'Evidence-backed impact claims',
  },
]

export default function AtlasOperatingCycle() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeStage = stages[activeIndex]

  return (
    <div className="grid overflow-hidden border border-[#c9c2b1] bg-[#f7f3ea] lg:grid-cols-[0.82fr_1.18fr]">
      <div className="bg-[#17382d] p-5 text-[#f7f0df] sm:p-7">
        <div className="mb-6 flex items-center justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#d8c28f]">The operating model</p>
          <p className="font-mono text-[10px] text-[#91a397]">{String(activeIndex + 1).padStart(2, '0')} / 06</p>
        </div>
        <div className="flex flex-col gap-2" aria-label="Select a stage">
          {stages.map((stage, index) => (
            <button
              key={stage.number}
              type="button"
              aria-pressed={activeIndex === index}
              onClick={() => setActiveIndex(index)}
              className={'group flex items-center gap-4 border px-4 py-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8c28f] ' + (activeIndex === index ? 'border-[#d8c28f] bg-[#285241]' : 'border-[#466253] hover:border-[#91a397] hover:bg-white/5')}
            >
              <span className="font-mono text-[10px] text-[#d8c28f]">{stage.number}</span>
              <span className="flex-1 font-serif text-xl">{stage.name}</span>
              {activeIndex === index ? <CheckCircle2 aria-hidden="true" className="size-4 text-[#d8c28f]" /> : <ArrowUpRight aria-hidden="true" className="size-4 text-[#91a397] opacity-0 transition-opacity group-hover:opacity-100" />}
            </button>
          ))}
        </div>
        <p className="mt-6 max-w-sm text-xs leading-relaxed text-[#b9c0b5]">The process is iterative. New observations and verified outcomes can change the next decision.</p>
      </div>

      <div className="flex flex-col justify-between p-6 sm:p-9">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a07837]">{activeStage.number} / {activeStage.name}</p>
          <div aria-live="polite" className="min-h-[190px]">
            <h3 className="mt-5 max-w-xl font-serif text-3xl font-light leading-tight tracking-[-0.03em] text-[#17382d] sm:text-4xl">{activeStage.title}</h3>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#687168]">{activeStage.description}</p>
          </div>
        </div>
        <div className="mt-8 grid gap-3 border-t border-[#d4cebd] pt-6 sm:grid-cols-3">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-[#a07837]">Inputs</p>
            <p className="mt-2 text-xs leading-relaxed text-[#455148]">{activeStage.inputs}</p>
          </div>
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-[#a07837]">Produces</p>
            <p className="mt-2 text-xs leading-relaxed text-[#455148]">{activeStage.output}</p>
          </div>
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-[#a07837]">Safeguard</p>
            <p className="mt-2 text-xs leading-relaxed text-[#455148]">{activeStage.safeguard}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
