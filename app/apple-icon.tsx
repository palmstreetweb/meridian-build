import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 110,
          background: '#2B47B0', // Cobalt-blue
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#EFEBE2', // Cream
          fontWeight: 900,
          fontFamily: 'sans-serif',
        }}
      >
        M
      </div>
    ),
    {
      ...size,
    }
  );
}
