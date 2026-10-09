export default function manifest() {
  return {
    name: 'Raju Kumar Pal | Portfolio',
    short_name: 'RKP Portfolio',
    description: 'Professional portfolio and technical blog of Raju Kumar Pal, a Frontend Developer specialized in React.js and Next.js.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#000000',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
