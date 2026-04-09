import type { Metadata } from 'next';
import { Providers } from './providers';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import './globals.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'TAOflow — DEX & NFT Marketplace on Bittensor EVM',
  description: 'The premier decentralized exchange and NFT marketplace on Bittensor EVM (Chain 964). Swap tokens, provide liquidity, and trade NFTs.',
  keywords: ['Bittensor', 'DEX', 'NFT', 'TAO', 'DeFi', 'EVM', 'swap', 'liquidity'],
  openGraph: {
    title: 'TAOflow',
    description: 'DEX & NFT Marketplace on Bittensor EVM',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
