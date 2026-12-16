'use client'

import type { FormEvent, ReactNode } from 'react'
import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Mail, MessageCircle, X } from 'lucide-react'
import AtlasNewsletter from '@/components/atlas-newsletter'

type RequestState = 'idle' | 'loading' | 'error'

export default function AtlasConversion({ children }: { children: ReactNode }) {
  const [pilotOpen, setPilotOpen] = useState(false)
  const [newsletterOpen, setNewsletterOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [pilotState, setPilotState] = useState<RequestState>('idle')
  const [newsletterState, setNewsletterState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  useEffect(() => {
    function handleOpenPilot() {
      setSubmitted(false)
      setPilotState('idle')
      setPilotOpen(true)
    }

    window.addEventListener('atlas:open-pilot', handleOpenPilot)
    return () => window.removeEventListener('atlas:open-pilot', handleOpenPilot)
  }, [])

  useEffect(() => {
    if (!pilotOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setPilotOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [pilotOpen])

  function openPilot() {
    setSubmitted(false)
    setPilotState('idle')
    setPilotOpen(true)
  }

  async function submitPilot(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPilotState('loading')

    const form = new FormData(event.currentTarget)
    const response = await fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(form.entries())),
    }).catch(() => null)

    if (!response?.ok) {
      setPilotState('error')
      return
    }

    setPilotState('idle')
    setSubmitted(true)
  }

  async function submitNewsletter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNewsletterState('loading')

    const form = new FormData(event.currentTarget)
    const response = await fetch('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: String(form.get('email') ?? ''),
        consent: form.get('consent') === 'true',
        website: String(form.get('website') ?? ''),
      }),
    }).catch(() => null)

    if (!response?.ok) {
      setNewsletterState('error')
      return
    }

    setNewsletterState('success')
  }

  return (
    <>
      {children}

      <button
        type="button"
        onClick={openPilot}
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 bg-[#a07837] px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-white shadow-[0_10px_30px_rgba(20,45,35,0.2)] transition-transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8c28f]"
        aria-label="Discuss a pilot with Atlas Sanctum"
      >
        <MessageCircle aria-hidden="true" className="size-4" />
        Discuss a pilot
      </button>

      <button
        type="button"
        onClick={() => setNewsletterOpen((open) => !open)}
        className="fixed bottom-[76px] right-5 z-30 grid size-11 place-items-center border border-[#a07837] bg-[#f7f3ea] text-[#a07837] shadow-[0_8px_24px_rgba(20,45,35,0.12)] transition-colors hover:bg-[#efe8d8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a07837]"
        aria-label="Open newsletter signup"
        aria-expanded={newsletterOpen}
        aria-controls="atlas-newsletter-panel"
      >
        <Mail aria-hidden="true" className="size-4" />
      </button>

      <AtlasNewsletter
        open={newsletterOpen}
        state={newsletterState}
        onClose={() => setNewsletterOpen(false)}
        onSubmit={submitNewsletter}
      />

      {pilotOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#102a21]/65 p-3 sm:items-center sm:p-6"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setPilotOpen(false)
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="pilot-title"
            aria-describedby="pilot-description"
            className="max-h-[92vh] w-full max-w-xl overflow-y-auto border border-[#c9c2b1] bg-[#f7f3ea] p-6 text-[#17382d] shadow-[0_24px_80px_rgba(0,0,0,0.3)] sm:p-8"
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#a07837]">Institutional engagement</p>
                <h2 id="pilot-title" className="mt-3 font-serif text-3xl font-light sm:text-4xl">Bring us a difficult decision.</h2>
                <p id="pilot-description" className="mt-3 max-w-md text-sm leading-relaxed text-[#687168]">Tell us about the organization, place and decision you want to support. Please do not submit confidential beneficiary information.</p>
              </div>
              <button
                type="button"
                onClick={() => setPilotOpen(false)}
                aria-label="Close pilot inquiry"
                className="shrink-0 p-1 text-[#687168] hover:text-[#17382d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a07837]"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>

            {submitted ? (
              <div className="mt-8 border-t border-[#d4cebd] pt-7" role="status">
                <div className="flex size-11 items-center justify-center border border-[#a07837] text-[#a07837]">
                  <Check aria-hidden="true" className="size-5" />
                </div>
                <h3 className="mt-5 font-serif text-2xl">Inquiry received.</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#687168]">Your inquiry has been saved. The Atlas Sanctum team can review the details and follow up using the email address provided.</p>
                <button type="button" onClick={() => setPilotOpen(false)} className="mt-7 border border-[#a07837] px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8b682c]">Close</button>
              </div>
            ) : (
              <form onSubmit={submitPilot} className="mt-7 flex flex-col gap-4 border-t border-[#d4cebd] pt-6">
                <label aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden" tabIndex={-1}>
                  Website
                  <input name="website" autoComplete="off" tabIndex={-1} />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="text-xs text-[#455148]">Full name
                    <input autoFocus required name="name" autoComplete="name" className="mt-2 w-full border border-[#c9c2b1] bg-transparent px-3 py-2.5 text-sm outline-none focus:border-[#a07837] focus:ring-1 focus:ring-[#a07837]" />
                  </label>
                  <label className="text-xs text-[#455148]">Work email
                    <input required name="email" type="email" autoComplete="email" className="mt-2 w-full border border-[#c9c2b1] bg-transparent px-3 py-2.5 text-sm outline-none focus:border-[#a07837] focus:ring-1 focus:ring-[#a07837]" />
                  </label>
                  <label className="text-xs text-[#455148]">Organization
                    <input required name="organization" autoComplete="organization" className="mt-2 w-full border border-[#c9c2b1] bg-transparent px-3 py-2.5 text-sm outline-none focus:border-[#a07837] focus:ring-1 focus:ring-[#a07837]" />
                  </label>
                  <label className="text-xs text-[#455148]">Sector
                    <select required name="sector" defaultValue="" className="mt-2 w-full border border-[#c9c2b1] bg-[#f7f3ea] px-3 py-2.5 text-sm outline-none focus:border-[#a07837] focus:ring-1 focus:ring-[#a07837]">
                      <option value="" disabled>Select sector</option>
                      <option>Climate, water and resilience</option>
                      <option>Agriculture and food systems</option>
                      <option>Ethical and regenerative finance</option>
                      <option>Humanitarian and health systems</option>
                      <option>Public services and infrastructure</option>
                      <option>Research and open-source technology</option>
                      <option>Other / cross-sector</option>
                    </select>
                  </label>
                </div>
                <label className="text-xs text-[#455148]">Where is the work happening?
                  <input required name="location" autoComplete="address-level2" className="mt-2 w-full border border-[#c9c2b1] bg-transparent px-3 py-2.5 text-sm outline-none focus:border-[#a07837] focus:ring-1 focus:ring-[#a07837]" />
                </label>
                <label className="text-xs text-[#455148]">Problem or decision to be supported
                  <textarea required minLength={20} name="problem" rows={4} className="mt-2 w-full resize-y border border-[#c9c2b1] bg-transparent px-3 py-2.5 text-sm outline-none focus:border-[#a07837] focus:ring-1 focus:ring-[#a07837]" />
                </label>
                <label className="flex items-start gap-3 text-xs leading-relaxed text-[#687168]">
                  <input required name="consent" value="true" type="checkbox" className="mt-0.5 accent-[#a07837]" />
                  I consent to being contacted about this inquiry.
                </label>
                {pilotState === 'error' && <p role="alert" className="text-xs text-red-800">We could not submit the inquiry. Please check your connection and try again.</p>}
                <button disabled={pilotState === 'loading'} className="inline-flex items-center justify-center gap-2 bg-[#17382d] px-4 py-3.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f7f0df] transition-colors hover:bg-[#285241] disabled:cursor-wait disabled:opacity-60">
                  {pilotState === 'loading' ? 'Submitting inquiry…' : 'Send pilot inquiry'}
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </button>
                <p className="text-[10px] leading-relaxed text-[#687168]">Do not include confidential beneficiary data or sensitive personal information. See our privacy principles for more.</p>
              </form>
            )}
          </section>
        </div>
      )}
    </>
  )
}
