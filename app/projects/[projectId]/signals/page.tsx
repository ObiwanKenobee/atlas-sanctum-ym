import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Field Signals | Atlas Sanctum', description: 'Review place-linked field observations, interviews, and surveys in a project evidence register.' }

const fieldTypes = ['field_observation', 'survey', 'interview']

export default async function ProjectSignalsPage({ params }: { params: Promise<{ projectId: string }> }) {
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
  const [placesResult, itemsResult] = await Promise.all([
    supabase.from('project_places').select('id, name, administrative_area').eq('project_id', project.id).eq('organization_id', project.organization_id),
    supabase.from('evidence_items').select('id, place_id').eq('project_id', project.id).eq('organization_id', project.organization_id),
  ])
  if (placesResult.error || itemsResult.error) throw new Error('Unable to load field signal records')
  const items = itemsResult.data ?? []
  const { data: records, error: recordsError } = items.length ? await supabase.from('evidence_versions').select('id, evidence_item_id, evidence_type, title, description, source_type, source_name, collected_at, collection_method, limitations, version_number').in('evidence_item_id', items.map((item) => item.id)).eq('project_id', project.id).eq('organization_id', project.organization_id).in('evidence_type', fieldTypes).order('collected_at', { ascending: false }) : { data: [], error: null }
  if (recordsError) throw new Error('Unable to load field signal records')
  const placesById = new Map((placesResult.data ?? []).map((place) => [place.id, place] as const))
  const itemById = new Map(items.map((item) => [item.id, item] as const))
  const signals = (records ?? []).map((record) => { const placeId = itemById.get(record.evidence_item_id)?.place_id; const place = placeId ? placesById.get(placeId) : null; return { ...record, place: place ? `${place.name}${place.administrative_area ? ` · ${place.administrative_area}` : ''}` : 'Place unavailable' } })
  return <main className="min-h-screen bg-[#f7f3ea] text-[#17382d]"><header className="border-b border-[#d4cebd]"><div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 sm:px-8"><Link href={`/projects/${project.id}/constellation`} className="text-xs text-[#687168] hover:text-[#17382d]">← Project constellation</Link><Link href={`/projects/${project.id}/evidence`} className="text-[10px] uppercase tracking-[0.14em] text-[#a07837]">Evidence registry</Link></div></header><div className="mx-auto max-w-6xl px-5 py-14 sm:px-8"><p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a07837]">{project.name} / Field signals</p><h1 className="mt-5 max-w-4xl font-serif text-6xl font-light leading-[0.95] tracking-[-0.04em] sm:text-8xl">Listen close. <em className="text-[#a07837]">Stay precise.</em></h1><p className="mt-7 max-w-2xl text-lg leading-relaxed text-[#687168]">A place-linked view of field observations, surveys, and interviews already recorded in this project. Each item is a source record—not a claim of consensus, independent verification, or a representative community voice.</p><div className="mt-10 flex flex-wrap gap-4 border-y border-[#c9c2b1] py-5 text-xs text-[#687168]"><span><strong className="font-serif text-2xl font-normal text-[#17382d]">{signals.length}</strong> field records</span><span><strong className="font-serif text-2xl font-normal text-[#17382d]">{new Set(signals.map((signal) => signal.place)).size}</strong> places represented</span></div>{signals.length ? <div className="divide-y divide-[#d4cebd]">{signals.map((signal) => <article key={signal.id} className="grid gap-4 py-7 md:grid-cols-[1fr_auto] md:items-start"><div><div className="flex flex-wrap gap-2 font-mono text-[9px] uppercase tracking-[0.13em] text-[#a07837]"><span>{signal.evidence_type.replaceAll('_', ' ')}</span><span>·</span><span>{signal.source_type.replaceAll('_', ' ')}</span><span>·</span><span>Version {signal.version_number}</span></div><h2 className="mt-3 font-serif text-3xl font-light">{signal.title}</h2><p className="mt-2 text-xs text-[#687168]">{signal.place} · {signal.source_name}</p><p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#687168]">{signal.description}</p><div className="mt-4 grid gap-3 text-xs text-[#687168] sm:grid-cols-2"><p><strong className="font-medium text-[#17382d]">Collection method:</strong> {signal.collection_method}</p><p><strong className="font-medium text-[#17382d]">Limitations:</strong> {signal.limitations}</p></div></div><time className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#687168]" dateTime={signal.collected_at}>{new Date(signal.collected_at).toLocaleDateString('en-KE')}</time></article>)}</div> : <div className="mt-8 border border-dashed border-[#b9b29f] p-8"><h2 className="font-serif text-3xl font-light">No field signals recorded.</h2><p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#687168]">Add an observation, survey, or interview through the evidence registry. Before recording testimony, follow your organization’s consent and data-minimization practices; avoid storing personal identifiers unless necessary and authorized.</p><Link href={`/projects/${project.id}/evidence`} className="mt-5 inline-flex bg-[#17382d] px-4 py-3 text-[10px] uppercase tracking-[0.14em] text-[#f7f3ea]">Open evidence registry</Link></div>}<p className="mt-10 border-t border-[#d4cebd] pt-5 text-xs leading-relaxed text-[#687168]">Access is limited to active project members through server-side membership checks and database row-level security. This release does not provide anonymous public submissions, consent management, or automated hazard alerts.</p></div></main>
}
