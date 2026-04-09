'use client';

import { useState } from 'react';
import { PoolInfo } from '@/types/dex';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import { cn } from '@/lib/utils';

interface RemoveLiquidityProps {
  pool: PoolInfo;
}

const PRESETS = [25, 50, 75, 100];

export default function RemoveLiquidity({ pool }: RemoveLiquidityProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [percent, setPercent] = useState(50);

  // Mock user LP position
  const mockLPAmount = 0;

  return (
    <>
      <Button variant="secondary" onClick={() => setIsOpen(true)} size="md">
        Remove
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={`Remove ${pool.token0.symbol}/${pool.token1.symbol} Liquidity`}
      >
        {mockLPAmount === 0 ? (
          <div className="text-center py-8">
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <p className="text-slate-400 text-sm">You have no liquidity position in this pool.</p>
            <p className="text-slate-500 text-xs mt-1">Add liquidity first to earn fees.</p>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="p-4 rounded-xl bg-bg-secondary border border-white/5 text-center">
              <div className="text-5xl font-bold text-white mb-1">{percent}%</div>
              <div className="text-xs text-slate-400">Amount to remove</div>
            </div>

            <input
              type="range"
              min={1}
              max={100}
              value={percent}
              onChange={(e) => setPercent(Number(e.target.value))}
              className="w-full accent-accent-blue"
            />

            <div className="flex gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p}
                  onClick={() => setPercent(p)}
                  className={cn(
                    'flex-1 py-1.5 rounded-lg text-sm font-medium transition-all',
                    percent === p
                      ? 'bg-accent-blue text-white'
                      : 'bg-bg-secondary border border-white/8 text-slate-300 hover:border-white/20'
                  )}
                >
                  {p}%
                </button>
              ))}
            </div>

            <Button
              fullWidth
              size="lg"
              variant="danger"
              onClick={() => alert('Liquidity contracts not deployed yet — coming soon!')}
            >
              Remove Liquidity
            </Button>
          </div>
        )}
      </Modal>
    </>
  );
}
