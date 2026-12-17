import { ImageResponse } from 'next/og';

export const alt = 'Umar Sadiq – Flutter & Mobile App Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center',
          padding: 80, background: 'linear-gradient(135deg,#07080f 40%,#1e1b4b)', color: '#fff',
        }}
      >
        <div style={{ fontSize: 28, color: '#4f8cff', letterSpacing: 6 }}>PORTFOLIO</div>
        <div style={{ fontSize: 96, fontWeight: 800, marginTop: 20 }}>Umar Sadiq</div>
        <div style={{ fontSize: 44, marginTop: 10, color: '#a78bfa' }}>Flutter & Mobile App Developer</div>
        <div style={{ fontSize: 28, marginTop: 40, color: '#94a3b8' }}>Flutter · Dart · Firebase · Supabase · Node.js · Next.js</div>
      </div>
    ),
    size,
  );
}
