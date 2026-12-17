import { ImageResponse } from 'next/og';

export const alt = 'Muhammad Uzair – Amazon FBA Guru';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center',
          padding: 80, background: 'linear-gradient(135deg,#08070a 40%,#2a1503)', color: '#fff',
        }}
      >
        <div style={{ fontSize: 28, color: '#f59e0b', letterSpacing: 6 }}>PORTFOLIO</div>
        <div style={{ fontSize: 96, fontWeight: 800, marginTop: 20 }}>Muhammad Uzair</div>
        <div style={{ fontSize: 44, marginTop: 10, color: '#fbbf24' }}>Amazon FBA Guru</div>
        <div style={{ fontSize: 28, marginTop: 40, color: '#94a3b8' }}>Product Research · Listing SEO · PPC · China Sourcing</div>
      </div>
    ),
    size,
  );
}
