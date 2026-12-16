'use client'

import { ArrowUpRight } from 'lucide-react'

type PilotTriggerProps = {
  label?: string
  variant?: 'gold' | 'outline' | 'dark'
  className?: string
}

export default function PilotTrigger({
  label = 'Discuss a pilot',
  variant = 'gold',
  className = '',
}: PilotTriggerProps) {
  const styles = {
    gold: 'bg-[#d8c28f] text-[#17382d] hover:bg-[#ead8a8]',
    outline: 'border border-[#b59451] text-[#f7f0df] hover:bg-[#d8c28f] hover:text-[#17382d]',
    dark: 'bg-[#17382d] text-[#f7f0df] hover:bg-[#285241]',
  }

  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event('atlas:open-pilot'))}
      className={'inline-flex items-center justify-center gap-2 px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.15em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8c28f] ' + styles[variant] + ' ' + className}
    >
      {label}
      <ArrowUpRight aria-hidden="true" className="size-3.5" />
    </button>
  )
}
