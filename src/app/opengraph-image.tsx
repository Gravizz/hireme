import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Gravizz - Full Stack Developer';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px',
          fontFamily: 'Inter, system-ui, sans-serif',
        }}
      >
        {/* Decorative gradient blobs */}
        <div
          style={{
            position: 'absolute',
            top: -100,
            right: -100,
            width: 400,
            height: 400,
            background: 'radial-gradient(circle, rgba(245, 158, 11, 0.3) 0%, transparent 70%)',
            borderRadius: '50%',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -100,
            left: -100,
            width: 400,
            height: 400,
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%)',
            borderRadius: '50%',
          }}
        />

        {/* Main content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '24px',
            zIndex: 1,
          }}
        >
          <h1
            style={{
              fontSize: '72px',
              fontWeight: 900,
              color: '#ffffff',
              textAlign: 'center',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              margin: 0,
            }}
          >
            Gravizz
          </h1>
          
          <p
            style={{
              fontSize: '32px',
              fontWeight: 600,
              background: 'linear-gradient(90deg, #f59e0b, #fbbf24, #d97706)',
              backgroundClip: 'text',
              color: 'transparent',
              textAlign: 'center',
              margin: 0,
            }}
          >
            Full Stack Developer
          </p>
          
          <p
            style={{
              fontSize: '24px',
              color: '#a1a1aa',
              textAlign: 'center',
              maxWidth: '800px',
              marginTop: '16px',
              lineHeight: 1.5,
            }}
          >
            Building Scalable Future Systems
          </p>

          {/* Tech stack tags */}
          <div
            style={{
              display: 'flex',
              gap: '12px',
              marginTop: '32px',
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            {['React', 'Next.js', 'TypeScript', 'Python', 'Go', 'IoT'].map((tech) => (
              <span
                key={tech}
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#ffffff',
                  padding: '12px 24px',
                  borderRadius: '9999px',
                  fontSize: '18px',
                  fontWeight: 500,
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
