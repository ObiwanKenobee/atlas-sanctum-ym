import type { Metadata } from 'next'
import AtlasConversion from '@/components/atlas-conversion'
import AtlasSite from '@/components/atlas-site'

export const metadata: Metadata = {
  title: 'Evidence-Led Decision Intelligence for Human Flourishing',
  description: 'Atlas Sanctum connects places, evidence, institutional decisions and verified outcomes through open, accountable intelligence infrastructure for public-interest work.',
  keywords: ['Atlas Sanctum', 'decision intelligence', 'evidence-led infrastructure', 'water resilience', 'regenerative agriculture', 'humanitarian coordination', 'programme accountability', 'public interest technology'],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Atlas Sanctum | Intelligence for a More Flourishing World',
    description: 'Connect real-world evidence, institutional knowledge and responsible decisions.',
  },
}

export default function Page() {
  return (
    <AtlasConversion>
      <AtlasSite />
    </AtlasConversion>
  )
}
