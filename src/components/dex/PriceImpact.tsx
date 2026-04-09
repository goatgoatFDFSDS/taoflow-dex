import { SwapQuote } from '@/lib/dex';
import { Token } from '@/lib/constants';
import { formatNumber, getPriceImpactColor, cn } from '@/lib/utils';

interface PriceImpactProps {
  quote: SwapQuote;
  tokenIn: Token;
  tokenOut: Token;
  slippage: number;
}

export default function PriceImpact({ quote, tokenIn, tokenOut, slippage }: PriceImpactProps) {
  const impactColor = getPriceImpactColor(quote.priceImpact);

  const rows = [
    {
      label: 'Exchange Rate',
      value: `1 ${tokenIn.symbol} = ${formatNumber(quote.executionPrice)} ${tokenOut.symbol}`,
    },
    {
      label: 'Price Impact',
      value: `${quote.priceImpact.toFixed(2)}%`,
      valueClass: impactColor,
    },
    {
      label: 'Minimum Received',
      value: `${formatNumber(quote.minimumReceived, 6)} ${tokenOut.symbol}`,
      tooltip: `After ${slippage}% slippage tolerance`,
    },
    {
      label: 'LP Fee (0.3%)',
      value: `$${formatNumber(quote.fee, 4)}`,
    },
  ];

  return (
    <div className="rounded-xl border border-white/5 bg-bg-secondary px-4 py-3 space-y-2.5">
      {rows.map(({ label, value, valueClass, tooltip }) => (
        <div key={label} className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-1">
            <span className="text-xs text-slate-400">{label}</span>
            {tooltip && (
              <div className="group relative">
                <svg className="w-3 h-3 text-slate-600 cursor-help" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                </svg>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block z-10">
                  <div className="bg-bg-elevated border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 whitespace-nowrap shadow-xl">
                    {tooltip}
                  </div>
                </div>
              </div>
            )}
          </div>
          <span className={cn('text-xs font-medium text-slate-200', valueClass)}>{value}</span>
        </div>
      ))}

      {quote.priceImpact > 5 && (
        <div className="mt-2 p-2.5 rounded-lg bg-red-500/10 border border-red-500/20">
          <p className="text-xs text-red-400 font-medium">
            High price impact warning — consider reducing your trade size.
          </p>
        </div>
      )}
    </div>
  );
}
