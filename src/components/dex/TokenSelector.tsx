'use client';

import { useState } from 'react';
import { Token, DEFAULT_TOKENS } from '@/lib/constants';
import { getTokenColor, getTokenInitials, cn } from '@/lib/utils';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';

interface TokenSelectorProps {
  selected: Token;
  onSelect: (token: Token) => void;
  excludeToken?: Token;
}

function TokenAvatar({ token, size = 'md' }: { token: Token; size?: 'sm' | 'md' | 'lg' }) {
  const sizes = { sm: 'w-6 h-6 text-xs', md: 'w-8 h-8 text-sm', lg: 'w-10 h-10 text-base' };
  return (
    <div
      className={cn('rounded-full flex items-center justify-center font-bold text-white flex-shrink-0', sizes[size])}
      style={{ background: `linear-gradient(135deg, ${getTokenColor(token.symbol)}, ${getTokenColor(token.symbol)}88)` }}
    >
      {getTokenInitials(token.symbol)}
    </div>
  );
}

export { TokenAvatar };

export default function TokenSelector({ selected, onSelect, excludeToken }: TokenSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');

  const filtered = DEFAULT_TOKENS.filter(
    (t) =>
      t.address !== excludeToken?.address &&
      (t.symbol.toLowerCase().includes(search.toLowerCase()) ||
        t.name.toLowerCase().includes(search.toLowerCase()))
  );

  const handleSelect = (token: Token) => {
    onSelect(token);
    setIsOpen(false);
    setSearch('');
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-bg-secondary border border-white/8 hover:border-white/15 transition-all duration-200 flex-shrink-0"
      >
        <TokenAvatar token={selected} size="sm" />
        <span className="font-semibold text-white text-sm">{selected.symbol}</span>
        <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Select Token">
        <div className="space-y-3">
          <Input
            placeholder="Search by name or symbol..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            autoFocus
          />

          {/* Popular tokens */}
          <div className="flex flex-wrap gap-2">
            {DEFAULT_TOKENS.slice(0, 3).map((token) => (
              <button
                key={token.address}
                onClick={() => handleSelect(token)}
                disabled={token.address === excludeToken?.address}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-secondary border border-white/8 hover:border-accent-blue/40 text-sm font-medium text-slate-300 hover:text-white transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <TokenAvatar token={token} size="sm" />
                {token.symbol}
              </button>
            ))}
          </div>

          <div className="border-t border-white/5 pt-3 space-y-1 max-h-64 overflow-y-auto">
            {filtered.map((token) => (
              <button
                key={token.address}
                onClick={() => handleSelect(token)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200',
                  token.address === selected.address
                    ? 'bg-accent-blue/10 border border-accent-blue/20'
                    : 'hover:bg-white/5'
                )}
              >
                <TokenAvatar token={token} size="md" />
                <div className="flex-1 text-left">
                  <div className="text-sm font-semibold text-white">{token.symbol}</div>
                  <div className="text-xs text-slate-400">{token.name}</div>
                </div>
                {token.address === selected.address && (
                  <svg className="w-4 h-4 text-accent-blue" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
              </button>
            ))}

            {filtered.length === 0 && (
              <div className="text-center py-8 text-slate-500 text-sm">
                No tokens found
              </div>
            )}
          </div>
        </div>
      </Modal>
    </>
  );
}
