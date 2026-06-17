import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header/Header';
import './globals.css';
import { ibm_plex_sans } from '@/styles/fonts';
import { twMerge } from 'tailwind-merge';

export const metadata: Metadata = {
  title: 'Pokedex Web',
  description: 'Pokedex Web',
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="pt" data-scroll-behavior="smooth">
      <body
        suppressHydrationWarning
        className={twMerge('bg-[#FFFAF8] h-dvh', ibm_plex_sans.className)}
      >
        <Header />
        <div className="max-w-7xl mx-auto! p-8! w-full">{children}</div>
      </body>
    </html>
  );
};

export default RootLayout;
