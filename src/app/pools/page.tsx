'use client';

import { usePools } from '@/hooks/usePools';
import PoolCard from '@/components/dex/PoolCard';
import { formatUSD } from '@/lib/utils';
import { SortField } from '@/types/dex';
import { cn } from '@/lib/utils';

const SORT_COLUMNS: { field: SortField; label: string }[] = [
  { field: 'tvl', label: 'TVL' },
  { field: 'volume24h', label: 'Vol 24h' },
  { field: 'apr', label: 'APR' },
];

export default function PoolsPage() {
  const { pools, sortField, sortDirection, searchQuery, setSearchQuery, handleSort } = usePools();

  const totalTVL = pools.reduce((sum, p) => sum + p.tvl, 0);
  const totalVolume = pools.reduce((sum, p) => sum + p.volume24h, 0);
  const totalFees = pools.reduce((sum, p) => sum + p.fees24h, 0);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">Liquidity Pools</h1>
        <p className="text-slate-400 text-sm">Provide liquidity and earn trading fees</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Total TVL', value: formatUSD(totalTVL) },
          { label: 'Volume 24h', value: formatUSD(totalVolume) },
          { label: 'Fees 24h', value: formatUSD(totalFees) },
        ].map(({ label, value }) => (
          <div key={label} className="p-4 rounded-2xl border border-white/5 bg-bg-card">
            <div className="text-xs text-slate-500 mb-1">{label}</div>
            <div className="text-xl font-bold text-white">{value}</div>
          </div>
        ))}
      </div>

      {/* Search + filters */}
      <div className="flex items-center justify-between gap-4 mb-4">
        <div className="relative flex-1 max-w-xs">
          <input
            type="text"
            placeholder="Search pools..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-bg-card border border-white/8 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-accent-blue/40 transition-colors"
          />
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        {/* Sort buttons (desktop) */}
        <div className="hidden sm:flex items-center gap-2">
          {SORT_COLUMNS.map(({ field, label }) => (
            <button
              key={field}
              onClick={() => handleSort(field)}
              className={cn(
                'flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                sortField === field
                  ? 'bg-accent-blue/15 text-accent-blue border border-accent-blue/20'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              )}
            >
              {label}
              {sortField === field && (
                <span className="text-[10px]">
                  {sortDirection === 'desc' ? '↓' : '↑'}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Table header (desktop) */}
      <div className="hidden sm:flex items-center gap-4 px-4 py-2 text-xs font-medium text-slate-500 uppercase tracking-wider">
        <span className="w-5 text-center">#</span>
        <span className="flex-1">Pool</span>
        <div className="grid grid-cols-3 gap-8">
          <span className="w-24 text-right">TVL</span>
          <span className="w-24 text-right">Vol 24h</span>
          <span className="w-16 text-right">APR</span>
        </div>
        <span className="w-4" />
      </div>

      {/* Pool list */}
      <div className="space-y-2">
        {pools.map((pool, i) => (
          <PoolCard key={pool.id} pool={pool} rank={i + 1} />
        ))}
      </div>

      {pools.length === 0 && (
        <div className="text-center py-16 text-slate-500">
          No pools match your search.
        </div>
      )}
    </div>
  );
}
