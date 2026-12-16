'use client'

import { useState } from 'react'
import { ArrowDownToLine, ArrowUpRight, MapPin, ShieldCheck } from 'lucide-react'

const samplePlaces = {
  Turkana: {
    country: 'Kenya',
    challenge: 'Water access and food security',
    freshness: 'Illustrative · 14 days',
    confidence: 'Moderate',
    evidenceCount: 42,
    description: 'An example scenario exploring seasonal water stress, uneven water-point coverage and changing access to markets.',
    interventions: [
      { name: 'Solar water points', cost: '$148k', impact: 'High', risk: 'Moderate', note: 'Improve access to reliable, locally maintained water infrastructure.' },
      { name: 'Drought-resilient seed banks', cost: '$72k', impact: 'Medium', risk: 'Low', note: 'Support seed access and preparedness for variable growing conditions.' },
      { name: 'Pastoral early-warning network', cost: '$34k', impact: 'Medium', risk: 'Low', note: 'Strengthen timely sharing of information relevant to pastoral livelihoods.' },
    ],
  },
  Kisumu: {
    country: 'Kenya',
    challenge: 'Urban flood resilience',
    freshness: 'Illustrative · 9 days',
    confidence: 'High',
    evidenceCount: 58,
    description: 'An example scenario considering flood exposure, drainage information, wetlands and the resilience of urban livelihoods.',
    interventions: [
      { name: 'Wetland restoration', cost: '$210k', impact: 'High', risk: 'Low', note: 'Explore nature-based approaches to water retention and ecosystem health.' },
      { name: 'Community drainage mapping', cost: '$41k', impact: 'Medium', risk: 'Low', note: 'Build a locally informed picture of drainage conditions and service gaps.' },
      { name: 'Climate-ready market hubs', cost: '$188k', impact: 'High', risk: 'Moderate', note: 'Consider resilient market infrastructure and continuity of livelihoods.' },
    ],
  },
  Mbarara: {
    country: 'Uganda',
    challenge: 'Smallholder productivity',
    freshness: 'Illustrative · 21 days',
    confidence: 'Moderate',
    evidenceCount: 37,
    description: 'An example scenario connecting cooperative capacity, soil information, grazing practices and access to markets.',
    interventions: [
      { name: 'Cooperative soil labs', cost: '$96k', impact: 'High', risk: 'Low', note: 'Improve access to locally relevant soil testing and advisory information.' },
      { name: 'Regenerative grazing pilots', cost: '$55k', impact: 'Medium', risk: 'Moderate', note: 'Test grazing approaches with clear ecological and livelihood indicators.' },
      { name: 'Market price observatory', cost: '$29k', impact: 'Medium', risk: 'Low', note: 'Improve access to transparent and timely market information.' },
    ],
  },
}

type SamplePlaceName = keyof typeof samplePlaces

export default function AtlasObservatoryDemo() {
  const [placeName, setPlaceName] = useState<SamplePlaceName>('Turkana')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const place = samplePlaces[placeName]
  const selectedOption = place.interventions[selectedIndex]

  function exportBrief() {
    const report = [
      '# Atlas Sanctum — Illustrative Decision Brief',
      '',
      'STATUS: SIMULATED DEMONSTRATION — NOT VERIFIED FIELD EVIDENCE',
      'Generated: ' + new Date().toISOString(),
      'Place: ' + placeName + ', ' + place.country,
      'Challenge: ' + place.challenge,
      '',
      '## Evidence context',
      place.description,
      'Illustrative source records: ' + place.evidenceCount,
      'Illustrative confidence: ' + place.confidence,
      'Illustrative freshness: ' + place.freshness,
      '',
      '## Selected option',
      'Intervention: ' + selectedOption.name,
      'Illustrative cost: ' + selectedOption.cost,
      'Illustrative impact: ' + selectedOption.impact,
      'Illustrative risk: ' + selectedOption.risk,
      'Description: ' + selectedOption.note,
      '',
      '## Requirements before a real decision',
      '- Replace sample values with dated, inspectable sources.',
      '- Confirm the geography and problem with local stakeholders.',
      '- Document assumptions, alternatives, uncertainty and decision authority.',
      '- Establish baselines, indicators and independent verification arrangements.',
      '',
      'Atlas Sanctum — evidence before assertion; verification before impact claims.',
    ].join('\n')

    const url = URL.createObjectURL(new Blob([report], { type: 'text/markdown;charset=utf-8' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'atlas-decision-brief-' + placeName.toLowerCase() + '-sample.md'
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <div className="overflow-hidden border border-[#c9c2b1] bg-[#f7f3ea] shadow-[0_24px_70px_rgba(23,56,45,0.09)]">
      <div className="flex flex-col justify-between gap-4 border-b border-[#d4cebd] px-5 py-4 sm:flex-row sm:items-center sm:px-7">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.17em] text-[#a07837]">Atlas Observatory / Demonstration environment</p>
          <p className="mt-1 text-sm text-[#17382d]">Place-based decision intelligence</p>
        </div>
        <span className="inline-flex items-center gap-2 self-start border border-[#c9c2b1] px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#72551f] sm:self-auto">
          <span className="size-1.5 rounded-full bg-[#b59451]" />
          Simulated data
        </span>
      </div>

      <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative flex min-h-[410px] flex-col justify-between overflow-hidden border-b border-[#d4cebd] bg-[#17382d] p-6 text-[#f7f0df] sm:p-8 lg:border-b-0 lg:border-r">
          <div aria-hidden="true" className="absolute inset-0 opacity-25" style={{ backgroundImage: 'linear-gradient(rgba(216,194,143,.22) 1px, transparent 1px), linear-gradient(90deg, rgba(216,194,143,.22) 1px, transparent 1px)', backgroundSize: '34px 34px' }} />
          <div aria-hidden="true" className="absolute -right-16 -top-10 size-80 rounded-full border border-[#d8c28f]/20" />
          <div aria-hidden="true" className="absolute -right-2 top-8 size-52 rounded-full border border-[#d8c28f]/25" />
          <div className="relative z-10">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#d8c28f]">Place profile / schematic view</p>
            <div className="mt-8 flex items-center gap-2 text-[#d8c28f]">
              <MapPin aria-hidden="true" className="size-4" />
              <span className="font-mono text-[10px] uppercase tracking-[0.14em]">{placeName} · {place.country}</span>
            </div>
            <h3 className="mt-4 max-w-sm font-serif text-4xl font-light leading-[1.02]">{place.challenge}</h3>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#c2cec4]">{place.description}</p>
          </div>
          <div className="relative z-10 mt-10 grid grid-cols-2 gap-3">
            <div className="border border-[#668073] bg-[#102a21]/55 p-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-[#b9c0b5]">Sample source records</p>
              <p className="mt-2 text-3xl font-light tabular-nums">{place.evidenceCount}</p>
            </div>
            <div className="border border-[#668073] bg-[#102a21]/55 p-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-[#b9c0b5]">Sample confidence</p>
              <p className="mt-2 text-xl font-light">{place.confidence}</p>
            </div>
          </div>
          <p className="relative z-10 mt-4 text-[9px] leading-relaxed text-[#aebbb0]">Schematic visual only. This panel is not a geographic map or a live field-data feed.</p>
        </div>

        <div className="p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#a07837]">Decision workspace</p>
              <p className="mt-1 text-sm text-[#17382d]">Explore an illustrative decision</p>
            </div>
            <button
              type="button"
              onClick={exportBrief}
              className="inline-flex items-center gap-2 border border-[#a07837] px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#8b682c] transition-colors hover:bg-[#efe8d8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a07837]"
            >
              <ArrowDownToLine aria-hidden="true" className="size-3.5" />
              Export brief
            </button>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-y border-[#d4cebd] py-4 sm:flex-row sm:items-center sm:justify-between">
            <label htmlFor="atlas-sample-place" className="text-xs text-[#687168]">Select a sample place</label>
            <select
              id="atlas-sample-place"
              value={placeName}
              onChange={(event) => {
                setPlaceName(event.target.value as SamplePlaceName)
                setSelectedIndex(0)
              }}
              className="w-full border border-[#c9c2b1] bg-transparent px-3 py-2 text-sm text-[#17382d] outline-none focus-visible:ring-2 focus-visible:ring-[#a07837] sm:w-auto"
            >
              <option value="Turkana">Turkana, Kenya</option>
              <option value="Kisumu">Kisumu, Kenya</option>
              <option value="Mbarara">Mbarara, Uganda</option>
            </select>
          </div>

          <div className="mt-5">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#a07837]">Illustrative evidence brief</p>
              <span className="text-[10px] text-[#687168]">{place.freshness}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#455148]">{place.description}</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="border border-[#d4cebd] p-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#687168]">Confidence</p>
                <p className="mt-2 text-sm text-[#17382d]">{place.confidence}</p>
              </div>
              <div className="border border-[#d4cebd] p-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#687168]">Source status</p>
                <p className="mt-2 text-sm text-[#17382d]">Sample records</p>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.15em] text-[#a07837]">Compare possible interventions</p>
            <div className="flex flex-col gap-2">
              {place.interventions.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={selectedIndex === index}
                  onClick={() => setSelectedIndex(index)}
                  className={'flex items-center justify-between gap-3 border p-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a07837] ' + (selectedIndex === index ? 'border-[#a07837] bg-[#efe8d8]' : 'border-[#d4cebd] hover:bg-[#f0ecdf]')}
                >
                  <span className="min-w-0">
                    <span className="block text-sm text-[#17382d]">{item.name}</span>
                    <span className="mt-1 block text-[9px] uppercase tracking-[0.11em] text-[#687168]">{item.cost} · {item.impact} illustrative impact · {item.risk} risk</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-[#a07837]" />
                </button>
              ))}
            </div>
            <div className="mt-4 border-l-2 border-[#a07837] bg-[#efe9dc] p-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#a07837]">Selected option / {selectedOption.name}</p>
              <p className="mt-2 text-xs leading-relaxed text-[#455148]">{selectedOption.note}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid border-t border-[#d4cebd] bg-[#efe9dc] sm:grid-cols-3">
        <div className="border-b border-[#d4cebd] px-5 py-4 sm:border-b-0 sm:border-r">
          <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-[#a07837]">01 / Authorize</p>
          <p className="mt-1 text-xs text-[#455148]">Human decision authority required</p>
        </div>
        <div className="border-b border-[#d4cebd] px-5 py-4 sm:border-b-0 sm:border-r">
          <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-[#a07837]">02 / Execute</p>
          <p className="mt-1 text-xs text-[#455148]">Implementation owner to be assigned</p>
        </div>
        <div className="px-5 py-4">
          <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-[#a07837]">03 / Verify</p>
          <p className="mt-1 text-xs text-[#455148]">Baseline and outcome evidence required</p>
        </div>
      </div>

      <div className="flex items-start gap-3 border-t border-[#d4cebd] bg-[#f0ecdf] px-5 py-4 sm:items-center">
        <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#8b682c] sm:mt-0" />
        <p className="text-[10px] leading-relaxed text-[#687168]">All figures and descriptions in this interactive example are illustrative. They are not verified field observations, investment advice, approved budgets or claims of achieved impact.</p>
      </div>
    </div>
  )
}
