import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';

export const alt = 'Code Minerals - Software Engineering, SaaS & AI Development Studio';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px 70px',
          backgroundColor: '#090D16',
          backgroundImage:
            'radial-gradient(circle at 85% 15%, rgba(37, 99, 235, 0.3) 0%, transparent 45%), radial-gradient(circle at 15% 85%, rgba(16, 185, 129, 0.25) 0%, transparent 45%)',
          color: '#F8FAFC',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        {/* Subtle grid pattern border */}
        <div
          style={{
            position: 'absolute',
            top: 20,
            left: 20,
            right: 20,
            bottom: 20,
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: 16,
            pointerEvents: 'none',
            display: 'flex',
          }}
        />

        {/* Top Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: 'linear-gradient(135deg, #3B82F6, #10B981)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                fontWeight: 900,
                fontSize: 24,
                boxShadow: '0 0 25px rgba(59, 130, 246, 0.6)',
              }}
            >
              CM
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 900,
                  letterSpacing: '0.15em',
                  color: '#FFFFFF',
                  display: 'flex',
                }}
              >
                CODE MINERALS
              </div>
              <div
                style={{
                  fontSize: 12,
                  letterSpacing: '0.2em',
                  color: '#60A5FA',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                }}
              >
                Full-Stack Software & AI Agency
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 20px',
              borderRadius: 30,
              backgroundColor: 'rgba(16, 185, 129, 0.12)',
              border: '1px solid rgba(16, 185, 129, 0.4)',
              color: '#6EE7B7',
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: '#10B981',
              }}
            />
            Global Engineering Studio
          </div>
        </div>

        {/* Center Tagline */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 20,
            margin: '25px 0',
          }}
        >
          <div
            style={{
              fontSize: 52,
              fontWeight: 900,
              lineHeight: 1.15,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
              display: 'flex',
            }}
          >
            We Architect Scalable SaaS, AI Systems & Next.js Platforms
          </div>

          <div
            style={{
              fontSize: 22,
              color: '#94A3B8',
              lineHeight: 1.4,
              maxWidth: 950,
              display: 'flex',
            }}
          >
            High-converting digital products, sub-second web performance, autonomous AI agents, and enterprise software architecture.
          </div>
        </div>

        {/* Bottom Footer */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            paddingTop: 20,
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 24,
              color: '#94A3B8',
              fontSize: 15,
              fontWeight: 600,
            }}
          >
            <span>Next.js 16</span>
            <span>•</span>
            <span>React & Node.js</span>
            <span>•</span>
            <span>Autonomous AI</span>
            <span>•</span>
            <span>Cloud Architecture</span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              color: '#34D399',
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: '0.04em',
            }}
          >
            codeminerals.com
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
