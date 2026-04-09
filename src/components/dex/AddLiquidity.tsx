'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { PoolInfo } from '@/types/dex';
import { formatUSD, getTokenColor, getTokenInitials } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';

interface AddLiquidityProps {
  pool: PoolInfo;
}

export default function AddLiquidity({ pool }: AddLiquidityProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [amount0, setAmount0] = useState('');
  const [amount1, setAmount1] = useState('');
  const { isConnected } = useAccount();

  // Mock: when user types token0 amount, compute token1 based on mock ratio
  const handleAmount0Change = (value: string) => {
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setAmount0(value);
      const num = parseFloat(value);
      if (!isNaN(num) && num > 0) {
        // Mock ratio based on reserves
        const ratio = parseFloat(pool.reserve1) / parseFloat(pool.reserve0);
        setAmount1((num * ratio).toFixed(4));
      } else {
        setAmount1('');
      }
    }
  };

  const handleAmount1Change = (value: string) => {
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setAmount1(value);
      const num = parseFloat(value);
      if (!isNaN(num) && num > 0) {
        const ratio = parseFloat(pool.reserve0) / parseFloat(pool.reserve1);
        setAmount0((num * ratio).toFixed(4));
      } else {
        setAmount0('');
      }
    }
  };

  return (
    <>
      <Button onClick={() => setIsOpen(true)} size="md">
        Add Liquidity
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={`Add ${pool.token0.symbol}/${pool.token1.symbol} Liquidity`}
      >
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-bg-secondary border border-white/5 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <span>{pool.token0.symbol} amount</span>
              <span>Balance: —</span>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="number"
                placeholder="0"
                value={amount0}
                onChange={(e) => handleAmount0Change(e.target.value)}
                className="flex-1 text-2xl font-light text-white bg-transparent border-none outline-none placeholder:text-slate-600"
              />
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-card border border-white/8">
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: getTokenColor(pool.token0.symbol) }}
                >
                  {getTokenInitials(pool.token0.symbol)}
                </div>
                <span className="text-sm font-semibold text-white">{pool.token0.symbol}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="w-8 h-8 rounded-lg bg-bg-card border border-white/8 flex items-center justify-center text-slate-400">
              +
            </div>
          </div>

          <div className="p-4 rounded-xl bg-bg-secondary border border-white/5">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <span>{pool.token1.symbol} amount</span>
              <span>Balance: —</span>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="number"
                placeholder="0"
                value={amount1}
                onChange={(e) => handleAmount1Change(e.target.value)}
                className="flex-1 text-2xl font-light text-white bg-transparent border-none outline-none placeholder:text-slate-600"
              />
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-card border border-white/8">
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: getTokenColor(pool.token1.symbol) }}
                >
                  {getTokenInitials(pool.token1.symbol)}
                </div>
                <span className="text-sm font-semibold text-white">{pool.token1.symbol}</span>
              </div>
            </div>
          </div>

          {amount0 && amount1 && (
            <div className="p-3.5 rounded-xl bg-bg-secondary border border-white/5 space-y-2">
              <p className="text-xs font-medium text-slate-400 mb-2">Position Details</p>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Pool share</span>
                <span className="text-slate-200">&lt; 0.01%</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Estimated APR</span>
                <span className="text-accent-green">{pool.apr.toFixed(1)}%</span>
              </div>
            </div>
          )}

          <Button
            fullWidth
            size="lg"
            disabled={!amount0 || !amount1 || !isConnected}
            onClick={() => alert('Liquidity contracts not deployed yet — coming soon!')}
          >
            {!isConnected ? 'Connect Wallet' : 'Supply Liquidity'}
          </Button>
        </div>
      </Modal>
    </>
  );
}
