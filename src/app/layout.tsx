import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Yashashvi Arora — Full Stack Developer',
  description: 'Interactive portfolio of Yashashvi Arora — Full Stack Developer specializing in Next.js, React & FastAPI',
  keywords: ['portfolio', 'full stack developer', 'react', 'nextjs', 'yashashvi arora'],
  openGraph: {
    title: 'Yashashvi Arora — Full Stack Developer',
    description: 'Interactive 3D portfolio experience',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
