'use client';

import { usePools } from '@/hooks/usePools';
import { formatUSD, formatPercent, getTokenColor, getTokenInitials } from '@/lib/utils';
import AddLiquidity from '@/components/dex/AddLiquidity';
import RemoveLiquidity from '@/components/dex/RemoveLiquidity';
import Link from 'next/link';
import { EXPLORER } from '@/lib/constants';

export default function PoolDetailPage({ params }: { params: { id: string } }) {
  const { pools } = usePools();
  const pool = pools.find((p) => p.id === params.id);

  if (!pool) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="text-slate-500 text-sm">Pool not found</div>
        <Link href="/pools" className="text-accent-blue text-sm mt-2 inline-block hover:underline">
          Back to Pools
        </Link>
      </div>
    );
  }

  const STATS = [
    { label: 'Total Value Locked', value: formatUSD(pool.tvl) },
    { label: 'Volume 24h', value: formatUSD(pool.volume24h) },
    { label: 'Volume 7d', value: formatUSD(pool.volume7d) },
    { label: 'Fees 24h', value: formatUSD(pool.fees24h) },
    { label: 'APR', value: formatPercent(pool.apr), highlight: true },
    { label: 'Fee Tier', value: '0.3%' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
        <Link href="/pools" className="hover:text-white transition-colors">Pools</Link>
        <span>/</span>
        <span className="text-slate-300">{pool.token0.symbol}/{pool.token1.symbol}</span>
      </div>

      {/* Pool header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          {/* Token pair avatars */}
          <div className="relative w-14 h-9">
            <div
              className="absolute left-0 w-9 h-9 rounded-full border-2 border-bg-primary flex items-center justify-center text-white text-sm font-bold"
              style={{ background: `linear-gradient(135deg, ${getTokenColor(pool.token0.symbol)}, ${getTokenColor(pool.token0.symbol)}88)` }}
            >
              {getTokenInitials(pool.token0.symbol)}
            </div>
            <div
              className="absolute left-5 w-9 h-9 rounded-full border-2 border-bg-primary flex items-center justify-center text-white text-sm font-bold"
              style={{ background: `linear-gradient(135deg, ${getTokenColor(pool.token1.symbol)}, ${getTokenColor(pool.token1.symbol)}88)` }}
            >
              {getTokenInitials(pool.token1.symbol)}
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">
              {pool.token0.symbol}/{pool.token1.symbol}
            </h1>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs px-2 py-0.5 rounded-md bg-white/5 text-slate-400">0.3% fee</span>
              <span className="text-xs px-2 py-0.5 rounded-md bg-accent-green/10 text-accent-green border border-accent-green/20">
                {formatPercent(pool.apr)} APR
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <RemoveLiquidity pool={pool} />
          <AddLiquidity pool={pool} />
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
        {STATS.map(({ label, value, highlight }) => (
          <div key={label} className="p-4 rounded-2xl border border-white/5 bg-bg-card">
            <div className="text-xs text-slate-500 mb-1.5">{label}</div>
            <div className={`text-lg font-bold ${highlight ? 'text-accent-green' : 'text-white'}`}>
              {value}
            </div>
          </div>
        ))}
      </div>

      {/* Pool composition */}
      <div className="rounded-2xl border border-white/5 bg-bg-card p-5 mb-6">
        <h2 className="text-sm font-semibold text-white mb-4">Pool Composition</h2>
        <div className="space-y-4">
          {[
            { token: pool.token0, reserve: pool.reserve0 },
            { token: pool.token1, reserve: pool.reserve1 },
          ].map(({ token, reserve }) => (
            <div key={token.symbol} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: `linear-gradient(135deg, ${getTokenColor(token.symbol)}, ${getTokenColor(token.symbol)}88)` }}
                >
                  {getTokenInitials(token.symbol)}
                </div>
                <span className="text-sm font-medium text-white">{token.symbol}</span>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-white">
                  {parseFloat(reserve).toLocaleString('en-US', { maximumFractionDigits: 2 })}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">50%</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contract info */}
      <div className="rounded-2xl border border-white/5 bg-bg-card p-5">
        <h2 className="text-sm font-semibold text-white mb-3">Contract Info</h2>
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-slate-500">LP Token</span>
            <a
              href={`${EXPLORER}/address/${pool.lpTokenAddress}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-accent-blue hover:text-accent-green transition-colors font-mono"
            >
              {pool.lpTokenAddress.slice(0, 10)}...{pool.lpTokenAddress.slice(-8)}
            </a>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-slate-500">Chain</span>
            <span className="text-xs text-slate-300">Bittensor EVM (964)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
