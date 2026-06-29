// app/layout.tsx
import type { Metadata } from 'next';
import { fontDisplay, fontSans, fontMono } from './fonts';
import { MotionProvider } from '../providers/motion-provider';
import './globals.css';
import { CustomCursor } from '@/components/ui/custom-cursor';

export const metadata: Metadata = {
  title: 'AETHERA | Cyber Luxury Residences',
  description: 'Ultra-luxury futuristic architectural spaces. Engineered with mathematical elegance and structural precision.',
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontDefinitions = `${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable}`;

  return (
    <html lang="en" className={fontDefinitions}>
      <body className="bg-aethera-black text-aethera-platinum antialiased selection:bg-aethera-gold selection:text-aethera-black">
        <MotionProvider>
          <CustomCursor />
          <main className="relative min-h-screen selection:bg-aethera-gold selection:text-aethera-black">
            {children}
          </main>
        </MotionProvider>
      </body>
    </html>
  );
}