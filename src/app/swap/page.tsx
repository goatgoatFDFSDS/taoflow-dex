import SwapCard from '@/components/dex/SwapCard';
import NetworkGuard from '@/components/ui/NetworkGuard';

export const metadata = {
  title: 'Swap — TAOflow',
  description: 'Swap tokens on Bittensor EVM with the best rates',
};

export default function SwapPage() {
  return (
    <NetworkGuard>
      <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 py-12">
        {/* Background decorations */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-green/4 rounded-full blur-3xl" />
        </div>

        <div className="relative w-full max-w-[480px]">
          <SwapCard />
        </div>

        {/* Stats strip */}
        <div className="relative mt-12 flex items-center gap-8 flex-wrap justify-center">
          {[
            { label: 'Total Volume', value: '$28.4M' },
            { label: 'Total Liquidity', value: '$9.2M' },
            { label: 'Trades', value: '142K' },
            { label: 'Chain', value: 'Bittensor EVM' },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <div className="text-base font-semibold text-white">{value}</div>
              <div className="text-xs text-slate-500 mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </NetworkGuard>
  );
}
