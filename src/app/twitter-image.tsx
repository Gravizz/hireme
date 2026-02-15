import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Gravizz - Full Stack Developer';

export const size = {
  width: 600,
  height: 600,
};

export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px',
          fontFamily: 'Inter, system-ui, sans-serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -50,
            right: -50,
            width: 200,
            height: 200,
            background: 'radial-gradient(circle, rgba(245, 158, 11, 0.4) 0%, transparent 70%)',
            borderRadius: '50%',
          }}
        />

        <h1
          style={{
            fontSize: '56px',
            fontWeight: 900,
            color: '#ffffff',
            textAlign: 'center',
            letterSpacing: '-0.02em',
            margin: 0,
          }}
        >
          G
        </h1>
        
        <p
          style={{
            fontSize: '20px',
            fontWeight: 600,
            color: '#f59e0b',
            textAlign: 'center',
            marginTop: '16px',
          }}
        >
          Full Stack
        </p>
      </div>
    ),
    {
      ...size,
    }
  );
}
