import Link from 'next/link'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import PilotTrigger from '@/components/pilot-trigger'

const platformLinks = [
  ['Platform overview', '/platform'],
  ['How it works', '/how-it-works'],
  ['Evidence and decisions', '/evidence'],
  ['Decision workspace', '/decisions'],
  ['Execution and verification', '/execution'],
  ['Governance and privacy', '/governance'],
]

const solutionLinks = [
  ['Water and climate resilience', '/solutions/water-climate-resilience'],
  ['Agriculture and food systems', '/solutions/agriculture-food-systems'],
  ['Programme accountability', '/solutions/programme-grant-accountability'],
  ['Humanitarian coordination', '/humanitarian'],
  ['All solutions', '/solutions'],
]

const researchLinks = [
  ['Research and insights', '/research'],
  ['Research lab', '/research/lab'],
  ['Methods and data sources', '/research/methods'],
  ['Field notes', '/research/field-notes'],
  ['Pilot opportunities', '/research/pilots'],
]

const commonsLinks = [
  ['Open-source projects', '/community/open-source-projects'],
  ['Contribute', '/community/contribute'],
  ['Principles and governance', '/community/principles-governance'],
]

function BrandMark() {
  return (
    <Link href="/" className="inline-flex items-center gap-3" aria-label="Atlas Sanctum home">
      <span className="grid size-10 place-items-center border border-[#b59451]">
        <span className="relative block size-5 rotate-45 border border-[#d8c28f]">
          <span className="absolute left-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d8c28f]" />
        </span>
      </span>
      <span className="font-serif text-lg tracking-[0.17em] text-[#f7f0df]">
        ATLAS <span className="font-sans text-[9px] font-medium tracking-[0.24em]">SANCTUM</span>
      </span>
    </Link>
  )
}

function DropdownLinks({ label, links }: { label: string; links: string[][] }) {
  return (
    <details className="group relative">
      <summary className="flex cursor-pointer list-none items-center gap-1 py-3 text-[10px] font-medium uppercase tracking-[0.16em] text-[#d1d9d0] transition-colors hover:text-[#d8c28f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8c28f]">
        {label}
        <ChevronDown aria-hidden="true" className="size-3 transition-transform group-open:rotate-180" />
      </summary>
      <div className="absolute right-0 top-full z-40 mt-1 w-72 border border-[#496456] bg-[#102a21] p-2 shadow-[0_18px_44px_rgba(0,0,0,0.26)]">
        {links.map(([title, href]) => (
          <Link
            key={href}
            href={href}
            className="block px-3 py-3 text-xs text-[#d1d9d0] transition-colors hover:bg-[#214637] hover:text-[#f7f0df] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d8c28f]"
          >
            {title}
          </Link>
        ))}
      </div>
    </details>
  )
}

export default function AtlasSiteHeader() {
  return (
    <header className="relative z-30 border-b border-white/10 bg-[#17382d]/95 px-5 backdrop-blur-md lg:px-10">
      <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-6">
        <BrandMark />

        <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary navigation">
          <Link href="#observatory" className="py-3 text-[10px] font-medium uppercase tracking-[0.16em] text-[#d1d9d0] transition-colors hover:text-[#d8c28f]">Observatory</Link>
          <DropdownLinks label="Platform" links={platformLinks} />
          <DropdownLinks label="Solutions" links={solutionLinks} />
          <DropdownLinks label="Research" links={researchLinks} />
          <DropdownLinks label="Commons" links={commonsLinks} />
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <Link href="/workspace" className="inline-flex items-center gap-2 px-3 py-3 text-[10px] font-medium uppercase tracking-[0.14em] text-[#d1d9d0] transition-colors hover:text-white">
            Workspace <ArrowUpRight aria-hidden="true" className="size-3" />
          </Link>
          <PilotTrigger />
        </div>

        <details className="group relative xl:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-2 border border-[#547064] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f7f0df] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d8c28f]">
            Menu <ChevronDown aria-hidden="true" className="size-3 transition-transform group-open:rotate-180" />
          </summary>
          <nav className="absolute right-0 top-full z-40 mt-3 flex max-h-[75vh] w-[min(88vw,360px)] flex-col gap-1 overflow-y-auto border border-[#496456] bg-[#102a21] p-4 shadow-[0_18px_44px_rgba(0,0,0,0.3)]" aria-label="Mobile navigation">
            <Link href="#observatory" className="border-b border-white/10 py-3 text-xs text-[#f7f0df]">Observatory</Link>
            <details className="border-b border-white/10 py-2">
              <summary className="cursor-pointer py-2 text-xs uppercase tracking-[0.12em] text-[#d8c28f]">Platform</summary>
              {platformLinks.map(([title, href]) => <Link key={href} href={href} className="block py-2 pl-3 text-sm text-[#d1d9d0]">{title}</Link>)}
            </details>
            <details className="border-b border-white/10 py-2">
              <summary className="cursor-pointer py-2 text-xs uppercase tracking-[0.12em] text-[#d8c28f]">Solutions</summary>
              {solutionLinks.map(([title, href]) => <Link key={href} href={href} className="block py-2 pl-3 text-sm text-[#d1d9d0]">{title}</Link>)}
            </details>
            <details className="border-b border-white/10 py-2">
              <summary className="cursor-pointer py-2 text-xs uppercase tracking-[0.12em] text-[#d8c28f]">Research</summary>
              {researchLinks.map(([title, href]) => <Link key={href} href={href} className="block py-2 pl-3 text-sm text-[#d1d9d0]">{title}</Link>)}
            </details>
            <details className="border-b border-white/10 py-2">
              <summary className="cursor-pointer py-2 text-xs uppercase tracking-[0.12em] text-[#d8c28f]">Commons</summary>
              {commonsLinks.map(([title, href]) => <Link key={href} href={href} className="block py-2 pl-3 text-sm text-[#d1d9d0]">{title}</Link>)}
            </details>
            <Link href="/workspace" className="py-3 text-xs font-medium uppercase tracking-[0.12em] text-[#f7f0df]">Open workspace <ArrowUpRight aria-hidden="true" className="ml-1 inline size-3" /></Link>
            <PilotTrigger className="mt-2 w-full" />
          </nav>
        </details>
      </div>
    </header>
  )
}
