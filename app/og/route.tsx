import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export async function GET() {
  const width = 1200;
  const height = 630;

  return new ImageResponse(
    (
      <div
        style={{
          width,
          height,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
          padding: '64px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 20,
              background: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            }} />
          </div>
          <div style={{ color: '#fff' }}>
            <div style={{ fontSize: 56, fontWeight: 800, lineHeight: 1 }}>PAAR Nigeria</div>
            <div style={{ fontSize: 28, opacity: 0.95 }}>Import Clearance & Customs Document Processing with AI</div>
          </div>
        </div>

        <div style={{ height: 24 }} />
        <div style={{ color: '#ecfdf5', fontSize: 24 }}>
          PAAR • Form M • Container Clearing Agents • Nigeria Customs
        </div>
        <div style={{ marginTop: 'auto', color: '#d1fae5', fontSize: 20 }}>paar.ng</div>
      </div>
    ),
    { width, height }
  );
}


