import { ImageResponse } from 'next/og';

export const alt = 'Muhammad Uzair – Amazon Private Label & PPC Specialist';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center',
          padding: 80, background: 'linear-gradient(135deg,#060914 40%,#1e1b4b)', color: '#fff',
        }}
      >
        <div style={{ fontSize: 28, color: '#facc15', letterSpacing: 6 }}>PORTFOLIO</div>
        <div style={{ fontSize: 96, fontWeight: 800, marginTop: 20 }}>Muhammad Uzair</div>
        <div style={{ fontSize: 40, marginTop: 10, color: '#facc15' }}>Amazon Private Label & PPC Specialist</div>
        <div style={{ fontSize: 28, marginTop: 40, color: '#94a3b8' }}>Private Label · PPC · Listing SEO · PPC Auditing</div>
      </div>
    ),
    size,
  );
}
