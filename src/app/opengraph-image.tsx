import { ImageResponse } from 'next/og';

export const alt = 'Shubham Shukla - Software Engineer';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #111827 0%, #1f2937 100%)',
          color: '#f9fafb',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            fontSize: 28,
            color: '#9ca3af',
            marginBottom: 20,
          }}
        >
          Portfolio
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: 16,
          }}
        >
          Shubham Shukla
        </div>
        <div
          style={{
            fontSize: 40,
            fontWeight: 500,
            color: '#d1d5db',
            marginBottom: 36,
          }}
        >
          Software Engineer
        </div>
        <div
          style={{
            fontSize: 24,
            color: '#9ca3af',
          }}
        >
          Angular · React · TypeScript · Node.js · Mumbai, India
        </div>
      </div>
    ),
    { ...size }
  );
}
