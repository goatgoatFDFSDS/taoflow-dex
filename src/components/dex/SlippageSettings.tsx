'use client';

import { useState } from 'react';
import Modal from '@/components/ui/Modal';
import { cn } from '@/lib/utils';

interface SlippageSettingsProps {
  slippage: number;
  onSlippageChange: (value: number) => void;
}

const PRESET_SLIPPAGES = [0.1, 0.5, 1.0];

export default function SlippageSettings({ slippage, onSlippageChange }: SlippageSettingsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [customValue, setCustomValue] = useState('');

  const isCustom = !PRESET_SLIPPAGES.includes(slippage);

  const handleCustomInput = (value: string) => {
    setCustomValue(value);
    const num = parseFloat(value);
    if (!isNaN(num) && num > 0 && num <= 50) {
      onSlippageChange(num);
    }
  };

  const getSlippageWarning = () => {
    if (slippage < 0.1) return 'Your transaction may fail';
    if (slippage > 5) return 'High slippage — front-run risk';
    return null;
  };

  const warning = getSlippageWarning();

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/5"
        title="Transaction settings"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <span className="text-xs font-medium">{slippage}%</span>
      </button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Transaction Settings">
        <div className="space-y-5">
          <div>
            <p className="text-sm font-medium text-slate-300 mb-3">Slippage Tolerance</p>
            <div className="flex items-center gap-2">
              {PRESET_SLIPPAGES.map((preset) => (
                <button
                  key={preset}
                  onClick={() => {
                    onSlippageChange(preset);
                    setCustomValue('');
                  }}
                  className={cn(
                    'flex-1 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                    slippage === preset
                      ? 'bg-accent-blue text-white'
                      : 'bg-bg-secondary border border-white/8 text-slate-300 hover:border-white/20'
                  )}
                >
                  {preset}%
                </button>
              ))}
              <div className="flex-1 relative">
                <input
                  type="number"
                  placeholder="Custom"
                  value={customValue}
                  onChange={(e) => handleCustomInput(e.target.value)}
                  className={cn(
                    'w-full py-2 px-3 rounded-xl text-sm font-medium text-center',
                    'bg-bg-secondary border transition-all duration-200 text-white',
                    isCustom
                      ? 'border-accent-blue'
                      : 'border-white/8 hover:border-white/20',
                    'focus:outline-none focus:border-accent-blue placeholder:text-slate-500'
                  )}
                />
              </div>
            </div>
            {warning && (
              <div className={cn(
                'mt-2 flex items-center gap-1.5 text-xs',
                slippage > 5 ? 'text-orange-400' : 'text-yellow-400'
              )}>
                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                </svg>
                {warning}
              </div>
            )}
          </div>

          <div>
            <p className="text-sm font-medium text-slate-300 mb-1">Transaction Deadline</p>
            <p className="text-xs text-slate-500">20 minutes (default)</p>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="w-full py-2.5 rounded-xl bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-sm font-medium hover:bg-accent-blue/20 transition-all"
          >
            Save Settings
          </button>
        </div>
      </Modal>
    </>
  );
}
