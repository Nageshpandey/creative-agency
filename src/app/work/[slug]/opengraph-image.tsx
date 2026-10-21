import { ImageResponse } from 'next/og';
import { workData } from '@/data/workData';

export const runtime = 'nodejs';

export const alt = 'Code Minerals Case Study';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = workData.find((p) => p.slug === slug);

  const title = project?.title || 'Architectural Case Study';
  const category = project?.category || 'Software Engineering';
  const client = project?.client || 'Enterprise Client';
  const year = project?.year || '2025';
  const technologies = project?.technologies?.slice(0, 4) || ['Next.js', 'TypeScript', 'AI', 'Cloud'];

  // Truncate title if extremely long for visual balance
  const displayTitle = title.length > 80 ? title.slice(0, 77) + '...' : title;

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
          backgroundColor: '#0A0D14',
          backgroundImage:
            'radial-gradient(circle at 85% 15%, rgba(208, 32, 32, 0.25) 0%, transparent 45%), radial-gradient(circle at 15% 85%, rgba(16, 64, 192, 0.25) 0%, transparent 45%)',
          color: '#F8FAFC',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        {/* Subtle grid border */}
        <div
          style={{
            position: 'absolute',
            top: 20,
            left: 20,
            right: 20,
            bottom: 20,
            border: '2px solid rgba(255, 255, 255, 0.1)',
            pointerEvents: 'none',
            display: 'flex',
          }}
        />

        {/* Top Header: Brand Logo & Category Pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          {/* Brand mark */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 46,
                height: 46,
                background: '#D02020',
                border: '3px solid #FFFFFF',
                boxShadow: '4px 4px 0px #F0C020',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                fontWeight: 900,
                fontSize: 22,
              }}
            >
              CM
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div
                style={{
                  fontSize: 20,
                  fontWeight: 900,
                  letterSpacing: '0.12em',
                  color: '#FFFFFF',
                  display: 'flex',
                }}
              >
                CODE MINERALS
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: '#94A3B8',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  display: 'flex',
                }}
              >
                Case Study • {year}
              </div>
            </div>
          </div>

          {/* Category Pill */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#F0C020',
              color: '#121212',
              padding: '8px 18px',
              border: '2px solid #121212',
              boxShadow: '3px 3px 0px #121212',
              fontSize: 14,
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
            }}
          >
            {category}
          </div>
        </div>

        {/* Middle Content: Case Study Title */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            maxWidth: 1000,
            marginTop: 20,
            marginBottom: 20,
          }}
        >
          <div
            style={{
              fontSize: displayTitle.length > 60 ? 46 : 52,
              fontWeight: 900,
              lineHeight: 1.15,
              color: '#FFFFFF',
              display: 'flex',
              flexWrap: 'wrap',
            }}
          >
            {displayTitle}
          </div>
          <div
            style={{
              fontSize: 20,
              color: '#CBD5E1',
              fontWeight: 500,
              display: 'flex',
            }}
          >
            Client: {client} • Production Architectural Delivery
          </div>
        </div>

        {/* Bottom Footer: Tech Stack Chips & URL */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            paddingTop: 24,
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          {/* Tech stack badges */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {technologies.map((tech) => (
              <div
                key={tech}
                style={{
                  display: 'flex',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  color: '#F8FAFC',
                  padding: '6px 14px',
                  borderRadius: 6,
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                {tech}
              </div>
            ))}
          </div>

          {/* Domain mark */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              fontSize: 16,
              fontWeight: 700,
              color: '#94A3B8',
              letterSpacing: '0.04em',
            }}
          >
            codeminerals.com/work
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
