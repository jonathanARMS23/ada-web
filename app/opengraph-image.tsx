import { ImageResponse } from 'next/og'
import { SITE_TITLE } from '@/lib/site'

export const alt = SITE_TITLE
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 96,
          background: '#f8fafc',
          color: '#12161c',
        }}
      >
        <div style={{ fontSize: 160, fontWeight: 800, letterSpacing: -4 }}>ADA</div>
        <div style={{ fontSize: 48, marginTop: 16, color: '#1779e1' }}>AI Engineering OS</div>
        <div style={{ fontSize: 30, marginTop: 40, color: '#515965' }}>
          ByARMS · Core open source et SaaS pour les équipes
        </div>
      </div>
    ),
    { ...size },
  )
}
