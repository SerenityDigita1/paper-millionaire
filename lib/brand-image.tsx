import { ImageResponse } from 'next/og'

const NAVY = '#0D1B2A'
const GOLD = '#C9A84C'
const DIM = '#8A9BB0'

export function brandMark({ width, height }: { width: number; height: number }) {
  const barWidth = Math.max(3, Math.round(height * 0.09))
  const barHeight = Math.round(height * 0.56)
  const fontSize = Math.round(height * 0.36)

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: NAVY,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: barWidth,
            height: barHeight,
            background: GOLD,
            borderRadius: barWidth,
            marginRight: Math.round(height * 0.08),
          }}
        />
        <div
          style={{
            display: 'flex',
            color: GOLD,
            fontSize,
            fontWeight: 700,
            letterSpacing: -0.5,
          }}
        >
          PM
        </div>
      </div>
    ),
    { width, height },
  )
}

export function brandCard({ width, height }: { width: number; height: number }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: NAVY,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '72px 80px',
        }}
      >
        <div
          style={{
            width: 160,
            height: 6,
            background: GOLD,
            borderRadius: 6,
            marginBottom: 36,
          }}
        />
        <div
          style={{
            display: 'flex',
            color: GOLD,
            fontSize: 26,
            letterSpacing: 6,
          }}
        >
          CHANGE MY TRAJECTORY
        </div>
        <div
          style={{
            display: 'flex',
            color: '#FFFFFF',
            fontSize: 76,
            fontWeight: 700,
            marginTop: 20,
            lineHeight: 1.05,
          }}
        >
          Paper Millionaire
        </div>
        <div
          style={{
            display: 'flex',
            color: 'rgba(255,255,255,0.72)',
            fontSize: 36,
            marginTop: 18,
          }}
        >
          The $100K Experiment
        </div>
        <div
          style={{
            display: 'flex',
            color: DIM,
            fontSize: 24,
            marginTop: 36,
          }}
        >
          Paper trades only, not financial advice.
        </div>
      </div>
    ),
    { width, height },
  )
}
