import Link from 'next/link';
import { PoolInfo } from '@/types/dex';
import { formatUSD, formatPercent, getTokenColor, getTokenInitials, cn } from '@/lib/utils';

interface PoolCardProps {
  pool: PoolInfo;
  rank?: number;
}

function TokenPairAvatars({ token0, token1 }: { token0: { symbol: string }; token1: { symbol: string } }) {
  return (
    <div className="relative flex-shrink-0 w-10 h-7">
      <div
        className="absolute left-0 top-0 w-7 h-7 rounded-full border-2 border-bg-card flex items-center justify-center text-white text-xs font-bold"
        style={{ background: `linear-gradient(135deg, ${getTokenColor(token0.symbol)}, ${getTokenColor(token0.symbol)}88)` }}
      >
        {getTokenInitials(token0.symbol)}
      </div>
      <div
        className="absolute left-3.5 top-0 w-7 h-7 rounded-full border-2 border-bg-card flex items-center justify-center text-white text-xs font-bold"
        style={{ background: `linear-gradient(135deg, ${getTokenColor(token1.symbol)}, ${getTokenColor(token1.symbol)}88)` }}
      >
        {getTokenInitials(token1.symbol)}
      </div>
    </div>
  );
}

export default function PoolCard({ pool, rank }: PoolCardProps) {
  return (
    <Link href={`/pool/${pool.id}`}>
      <div className="flex items-center gap-4 px-4 py-3.5 rounded-xl border border-white/5 bg-bg-card hover:border-white/10 hover:bg-bg-elevated transition-all duration-200 group cursor-pointer">
        {rank !== undefined && (
          <span className="text-xs font-medium text-slate-600 w-5 text-center flex-shrink-0">{rank}</span>
        )}

        <div className="flex items-center gap-3 min-w-0 flex-1">
          <TokenPairAvatars token0={pool.token0} token1={pool.token1} />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-white">
                {pool.token0.symbol}/{pool.token1.symbol}
              </span>
              <span className="text-xs px-1.5 py-0.5 rounded-md bg-white/5 text-slate-400">0.3%</span>
            </div>
          </div>
        </div>

        <div className="hidden sm:grid grid-cols-3 gap-8">
          <div className="text-right">
            <div className="text-xs text-slate-500 mb-0.5">TVL</div>
            <div className="text-sm font-medium text-white">{formatUSD(pool.tvl)}</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-500 mb-0.5">Vol 24h</div>
            <div className="text-sm font-medium text-white">{formatUSD(pool.volume24h)}</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-500 mb-0.5">APR</div>
            <div className={cn(
              'text-sm font-semibold',
              pool.apr >= 50 ? 'text-accent-green' : pool.apr >= 20 ? 'text-yellow-400' : 'text-slate-300'
            )}>
              {formatPercent(pool.apr)}
            </div>
          </div>
        </div>

        {/* Mobile: just show TVL and APR */}
        <div className="sm:hidden flex items-center gap-4">
          <div className="text-right">
            <div className="text-xs text-slate-500">TVL</div>
            <div className="text-xs font-medium text-white">{formatUSD(pool.tvl)}</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-500">APR</div>
            <div className={cn(
              'text-xs font-semibold',
              pool.apr >= 50 ? 'text-accent-green' : pool.apr >= 20 ? 'text-yellow-400' : 'text-slate-300'
            )}>
              {formatPercent(pool.apr)}
            </div>
          </div>
        </div>

        <svg className="w-4 h-4 text-slate-600 group-hover:text-slate-400 transition-colors flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  );
}
