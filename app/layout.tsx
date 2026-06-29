// app/layout.tsx
import type { Metadata } from 'next';
import { fontDisplay, fontSans, fontMono } from './fonts';
import { MotionProvider } from '../providers/motion-provider';
import './globals.css';
import { CustomCursor } from '@/components/ui/custom-cursor';

export const metadata: Metadata = {
  title: 'AETHERA | Cyber Luxury Residences',
  description: 'Ultra-luxury futuristic architectural spaces. Engineered with mathematical elegance and structural precision.',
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