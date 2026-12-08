import { brandCard } from '@/lib/brand-image'

export const alt = 'Paper Millionaire: The $100K Experiment. Paper trades only, not financial advice.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return brandCard(size)
}
