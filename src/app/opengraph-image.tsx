import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'SharingWala - Smart Workplace Carpooling & Bikepooling';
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
          background: 'linear-gradient(135deg, #020617 0%, #0B132B 50%, #051A1E 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px 80px',
          fontFamily: 'sans-serif',
          color: '#ffffff',
          border: '4px solid rgba(245, 176, 11, 0.25)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #F5B00B 0%, #D99206 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '28px',
                color: '#020617',
              }}
            >
              SW
            </div>
            <div style={{ display: 'flex', fontSize: '32px', fontWeight: 800, color: '#FFFFFF' }}>
              <span>Sharing</span>
              <span style={{ color: '#F5B00B' }}>Wala</span>
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              padding: '10px 24px',
              borderRadius: '999px',
              background: 'rgba(5, 150, 105, 0.25)',
              border: '1px solid #059669',
              color: '#34D399',
              fontSize: '18px',
              fontWeight: 600,
            }}
          >
            Verified Workplace Commute Network
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '980px' }}>
          <div
            style={{
              display: 'flex',
              fontSize: '52px',
              fontWeight: 900,
              lineHeight: 1.15,
              color: '#FFFFFF',
            }}
          >
            Smarter Carpooling & Bikepooling for Daily Commuters
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: '24px',
              color: '#94A3B8',
              lineHeight: 1.4,
            }}
          >
            Share empty seats, slash fuel expenses up to 70%, and travel safely with trusted verified professionals.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '30px',
          }}
        >
          <div style={{ display: 'flex', gap: '28px', fontSize: '18px', color: '#CBD5E1' }}>
            <div style={{ display: 'flex' }}>🛡️ 100% KYC Verified</div>
            <div style={{ display: 'flex' }}>⚡ Shake SOS Protection</div>
            <div style={{ display: 'flex' }}>📞 In-App Calling</div>
            <div style={{ display: 'flex' }}>💰 Fair Cost-Pooling</div>
          </div>
          <div style={{ display: 'flex', fontSize: '22px', fontWeight: 700, color: '#F5B00B' }}>
            sharingwala.com
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
