import type { Metadata } from 'next';
import { Syne, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'SkillDNA — AI-Powered Talent Intelligence',
  description:
    'Upload a resume, add a GitHub profile. SkillDNA cross-references every claim, surfaces hidden talent, and produces an intelligence report no ATS can match.',
  openGraph: {
    title: 'SkillDNA — Resume + GitHub Fusion Analysis',
    description:
      'AI-powered talent intelligence platform for smarter hiring decisions.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${syne.variable} ${ibmPlexMono.variable}`}>
      <body className="font-display antialiased">
        {children}
      </body>
    </html>
  );
}
