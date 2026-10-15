import { ImageResponse } from 'next/og';
import { getBlogBySlugFromStore } from '@/lib/blogStore';

export const runtime = 'nodejs';

export const alt = 'Code Minerals Engineering Article';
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
  const blog = await getBlogBySlugFromStore(slug);

  const title = blog?.title || 'Engineering & Software Architecture';
  const category = blog?.category || 'Engineering';
  const author = blog?.author || 'Code Minerals Team';
  const readTime = blog?.readTime || '5 min read';

  // Truncate title if extremely long for visual balance
  const displayTitle = title.length > 85 ? title.slice(0, 82) + '...' : title;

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
            'radial-gradient(circle at 85% 15%, rgba(37, 99, 235, 0.28) 0%, transparent 45%), radial-gradient(circle at 15% 85%, rgba(147, 51, 234, 0.22) 0%, transparent 45%)',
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
                width: 44,
                height: 44,
                borderRadius: 10,
                background: 'linear-gradient(135deg, #3B82F6, #10B981)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                fontWeight: 900,
                fontSize: 22,
                boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)',
              }}
            >
              CM
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div
                style={{
                  fontSize: 20,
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
                  fontSize: 11,
                  letterSpacing: '0.2em',
                  color: '#60A5FA',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                }}
              >
                Engineering & AI Studio
              </div>
            </div>
          </div>

          {/* Category Pill */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 18px',
              borderRadius: 30,
              backgroundColor: 'rgba(59, 130, 246, 0.12)',
              border: '1px solid rgba(96, 165, 250, 0.35)',
              color: '#93C5FD',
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
                backgroundColor: '#38BDF8',
              }}
            />
            {category}
          </div>
        </div>

        {/* Center: Blog Title */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 20,
            margin: '30px 0',
          }}
        >
          <div
            style={{
              fontSize: displayTitle.length > 55 ? 46 : 54,
              fontWeight: 800,
              lineHeight: 1.2,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
              display: 'flex',
            }}
          >
            {displayTitle}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              fontSize: 16,
              color: '#94A3B8',
            }}
          >
            <span style={{ color: '#E2E8F0', fontWeight: 600 }}>By {author}</span>
            <span>•</span>
            <span>{readTime}</span>
            <span>•</span>
            <span style={{ color: '#34D399', fontWeight: 600 }}>codeminerals.com</span>
          </div>
        </div>

        {/* Bottom Footer: Tech Badge & Verified Indicator */}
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
              gap: 8,
              color: '#64748B',
              fontSize: 14,
              fontWeight: 500,
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: 3,
                backgroundColor: '#10B981',
              }}
            />
            Technical Architecture & Deep Dive
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              color: '#38BDF8',
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: '0.04em',
            }}
          >
            Read Article →
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
