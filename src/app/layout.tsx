import React from 'react';
import type { Metadata } from 'next';
import { urw_geometric } from '../styles/fonts';
import Header from '@/components/Header/Header';
import './globals.css';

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
    <html lang="pt">
      <body suppressHydrationWarning className={urw_geometric.className}>
        <Header />
        <div className="max-w-7xl mx-auto! mt-4! w-full h-dvh">{children}</div>
      </body>
    </html>
  );
};

export default RootLayout;
