import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          backgroundColor: '#2B47B0', // Cobalt-blue
          padding: '80px',
          color: '#EFEBE2', // Cream
          position: 'relative',
        }}
      >
        {/* Blueprint line grid texture */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        {/* Brand Kicker + Main Heading */}
        <div style={{ display: 'flex', flexDirection: 'column', zIndex: 10 }}>
          <span 
            style={{ 
              fontSize: '18px', 
              letterSpacing: '6px', 
              fontWeight: 'bold', 
              color: '#EFEBE2', 
              opacity: 0.8, 
              marginBottom: '20px',
              fontFamily: 'monospace'
            }}
          >
            EST. 1985 // MERIDIAN BUILD
          </span>
          <h1 
            style={{ 
              fontSize: '80px', 
              fontWeight: 900, 
              textTransform: 'uppercase', 
              margin: 0, 
              lineHeight: 0.9, 
              color: '#FFFFFF', 
              letterSpacing: '-2px',
              fontFamily: 'sans-serif'
            }}
          >
            NEW HOME
            <br />
            BUILDERS
          </h1>
        </div>

        {/* Footer Info Row */}
        <div 
          style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'flex-end', 
            width: '100%', 
            zIndex: 10 
          }}
        >
          <p 
            style={{ 
              fontSize: '22px', 
              margin: 0, 
              color: '#EFEBE2', 
              opacity: 0.9,
              fontFamily: 'monospace'
            }}
          >
            New homes, built right since 1985.
          </p>
          <span 
            style={{ 
              fontSize: '12px', 
              letterSpacing: '2px', 
              color: '#EFEBE2', 
              opacity: 0.6, 
              border: '1px solid rgba(255, 255, 255, 0.2)', 
              padding: '8px 16px', 
              borderRadius: '999px',
              fontFamily: 'monospace'
            }}
          >
            PALMSTREETWEB.DESIGN
          </span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
