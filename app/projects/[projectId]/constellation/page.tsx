import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import ProjectConstellation from '@/components/project-constellation'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Decision Constellation | Atlas Sanctum', description: 'Trace project evidence, decisions, authorization, and alternatives through a time-aware record.' }

export default async function ProjectConstellationPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth')
  const { data: project, error: projectError } = await supabase.from('projects').select('id, organization_id, name, status').eq('id', projectId).maybeSingle()
  if (projectError) throw new Error('Unable to load this project')
  if (!project || project.status !== 'active') notFound()
  const { data: membership, error: membershipError } = await supabase.from('project_memberships').select('user_id').eq('project_id', project.id).eq('organization_id', project.organization_id).eq('user_id', user.id).eq('status', 'active').maybeSingle()
  if (membershipError) throw new Error('Unable to verify project access')
  if (!membership) notFound()

  const [placesResult, evidenceItemsResult, decisionsResult] = await Promise.all([
    supabase.from('project_places').select('id, name, administrative_area, created_at').eq('project_id', project.id).eq('organization_id', project.organization_id).order('created_at', { ascending: true }),
    supabase.from('evidence_items').select('id, place_id').eq('project_id', project.id).eq('organization_id', project.organization_id),
    supabase.from('decisions').select('id, place_id, created_at').eq('project_id', project.id).eq('organization_id', project.organization_id).order('created_at', { ascending: true }),
  ])
  if (placesResult.error || evidenceItemsResult.error || decisionsResult.error) throw new Error('Unable to load project constellation')
  const places = placesResult.data ?? []
  const evidenceItems = evidenceItemsResult.data ?? []
  const decisions = decisionsResult.data ?? []
  const decisionIds = decisions.map((decision) => decision.id)
  const itemIds = evidenceItems.map((item) => item.id)
  const [evidenceResult, versionsResult, approvalsResult, optionsResult, linksResult] = await Promise.all([
    itemIds.length ? supabase.from('evidence_versions').select('id, evidence_item_id, title, source_name, submitted_at, collected_at, version_number').in('evidence_item_id', itemIds).eq('project_id', project.id).eq('organization_id', project.organization_id).order('submitted_at', { ascending: true }) : Promise.resolve({ data: [], error: null }),
    decisionIds.length ? supabase.from('decision_versions').select('id, decision_id, decision_question, created_at, version_number').in('decision_id', decisionIds).eq('project_id', project.id).eq('organization_id', project.organization_id).order('created_at', { ascending: true }) : Promise.resolve({ data: [], error: null }),
    decisionIds.length ? supabase.from('decision_approvals').select('id, decision_id, decision_version_id, outcome, reviewed_at').in('decision_id', decisionIds).eq('project_id', project.id).eq('organization_id', project.organization_id).order('reviewed_at', { ascending: true }) : Promise.resolve({ data: [], error: null }),
    decisionIds.length ? supabase.from('decision_options').select('id, decision_id, decision_version_id, option_name, expected_benefit, material_risks, estimated_cost, currency_code, is_recommended').in('decision_id', decisionIds).eq('project_id', project.id).eq('organization_id', project.organization_id).order('created_at', { ascending: true }) : Promise.resolve({ data: [], error: null }),
    decisionIds.length ? supabase.from('decision_evidence_links').select('id, decision_id, decision_version_id, evidence_version_id, relevance_note').in('decision_id', decisionIds).eq('project_id', project.id).eq('organization_id', project.organization_id) : Promise.resolve({ data: [], error: null }),
  ])
  if (evidenceResult.error || versionsResult.error || approvalsResult.error || optionsResult.error || linksResult.error) throw new Error('Unable to load project decision trace')

  const placeById = new Map(places.map((place) => [place.id, place] as const))
  const itemById = new Map(evidenceItems.map((item) => [item.id, item] as const))
  const decisionById = new Map(decisions.map((decision) => [decision.id, decision] as const))
  const evidenceVersions = evidenceResult.data ?? []
  const decisionVersions = versionsResult.data ?? []
  const approvals = approvalsResult.data ?? []
  const options = optionsResult.data ?? []
  const links = linksResult.data ?? []

  const events = [
    ...places.map((place) => ({ id: `place-${place.id}`, label: place.name, detail: [place.administrative_area, 'Project place registered'].filter(Boolean).join(' · '), stage: 'place' as const, at: place.created_at })),
    ...evidenceVersions.map((evidence) => { const item = itemById.get(evidence.evidence_item_id); const place = item ? placeById.get(item.place_id) : null; return { id: `evidence-${evidence.id}`, label: evidence.title, detail: `${evidence.source_name}${place ? ` · ${place.name}` : ''} · v${evidence.version_number}`, stage: 'evidence' as const, at: evidence.submitted_at, href: `/projects/${project.id}/evidence` } }),
    ...decisionVersions.map((version) => ({ id: `decision-${version.id}`, label: version.decision_question, detail: `Proposal v${version.version_number} · ${decisionById.get(version.decision_id)?.place_id ? placeById.get(decisionById.get(version.decision_id)!.place_id!)?.name ?? 'Project decision' : 'Project decision'}`, stage: 'decision' as const, at: version.created_at, href: `/projects/${project.id}/decisions/${version.decision_id}` })),
    ...approvals.map((approval) => ({ id: `approval-${approval.id}`, label: `Proposal ${approval.outcome.replaceAll('_', ' ')}`, detail: `Independent review · version ${decisionVersions.find((version) => version.id === approval.decision_version_id)?.version_number ?? 'recorded'}`, stage: 'authorization' as const, at: approval.reviewed_at, href: `/projects/${project.id}/decisions/${approval.decision_id}` })),
  ].sort((a, b) => new Date(a.at).getTime() - new Date(b.at).getTime())
  const scenarios = options.map((option) => { const version = decisionVersions.find((item) => item.id === option.decision_version_id); return { id: option.id, decisionVersion: option.decision_version_id, decision: `${version?.decision_question ?? 'Decision record'} · v${version?.version_number ?? '?'}`, name: option.option_name, benefit: option.expected_benefit, risk: option.material_risks, cost: option.estimated_cost === null ? null : Number(option.estimated_cost), currency: option.currency_code, recommended: option.is_recommended } })
  const linkedEvidenceCount = new Set(links.map((link) => link.evidence_version_id)).size
  const freshnessSignals = evidenceVersions.map((evidence) => {
    const item = itemById.get(evidence.evidence_item_id)
    const place = item ? placeById.get(item.place_id) : null
    return { id: evidence.id, title: evidence.title, source: evidence.source_name, collectedAt: evidence.collected_at, place: place?.name ?? 'Place unavailable' }
  })

  return <main className="min-h-screen bg-[#f7f3ea] text-[#17382d]"><header className="border-b border-[#d4cebd]"><div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 lg:px-10"><Link href={`/projects/${project.id}/decisions`} className="text-xs text-[#687168] hover:text-[#17382d]">← Decision register</Link><Link href="/overview" className="font-serif text-lg tracking-[0.15em]">ATLAS <span className="font-sans text-[9px] tracking-[0.24em]">SANCTUM</span></Link></div></header><div className="mx-auto max-w-7xl px-5 py-14 lg:px-10"><p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a07837]">{project.name} / Constellation</p><h1 className="mt-5 max-w-4xl font-serif text-6xl font-light leading-[0.95] tracking-[-0.04em] sm:text-8xl">Follow the <em className="text-[#a07837]">thread.</em></h1><p className="mt-7 max-w-2xl text-lg leading-relaxed text-[#687168]">Trace what is recorded across places, evidence, proposals, and independent authorization. The view shows relationships and missing links without claiming that evidence proves an outcome.</p><div className="mt-10 grid gap-px border border-[#c9c2b1] bg-[#c9c2b1] sm:grid-cols-4"><div className="bg-[#f7f3ea] p-5"><p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#687168]">Places</p><p className="mt-3 font-serif text-3xl">{places.length}</p></div><div className="bg-[#f7f3ea] p-5"><p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#687168]">Evidence versions</p><p className="mt-3 font-serif text-3xl">{evidenceVersions.length}</p></div><div className="bg-[#f7f3ea] p-5"><p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#687168]">Decisions</p><p className="mt-3 font-serif text-3xl">{decisions.length}</p></div><div className="bg-[#f7f3ea] p-5"><p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#687168]">Evidence cited</p><p className="mt-3 font-serif text-3xl">{linkedEvidenceCount}</p></div></div><ProjectConstellation projectId={project.id} events={events} scenarios={scenarios} freshnessSignals={freshnessSignals} /></div></main>
}
