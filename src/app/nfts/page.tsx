'use client';

import { useCollections } from '@/hooks/useNFTs';
import CollectionCard from '@/components/nft/CollectionCard';
import { CollectionCategory } from '@/types/nft';
import { cn } from '@/lib/utils';

const CATEGORIES: { value: CollectionCategory; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'art', label: 'Art' },
  { value: 'utility', label: 'Utility' },
  { value: 'gaming', label: 'Gaming' },
  { value: 'music', label: 'Music' },
];

export default function NFTsPage() {
  const { collections, category, setCategory, searchQuery, setSearchQuery } = useCollections();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">NFT Marketplace</h1>
        <p className="text-slate-400 text-sm">Discover and trade NFTs on Bittensor EVM</p>
      </div>

      {/* Hero banner */}
      <div className="relative rounded-2xl overflow-hidden mb-10 border border-white/5">
        <div className="absolute inset-0 bg-gradient-to-r from-accent-blue/20 via-accent-purple/10 to-accent-green/15" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 50%, rgba(59,130,246,0.5), transparent 60%), radial-gradient(circle at 70% 50%, rgba(16,185,129,0.4), transparent 60%)`,
          }}
        />
        <div className="relative px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-xs text-accent-blue font-semibold uppercase tracking-widest mb-2">Featured</div>
            <h2 className="text-2xl font-bold text-white mb-1">TAOflow Pass</h2>
            <p className="text-slate-300 text-sm max-w-md">
              The official ecosystem pass. Get zero bridge fees, trading bot access, and 2x rewards boost.
            </p>
            <div className="flex items-center gap-4 mt-4">
              <div>
                <div className="text-xs text-slate-400">Floor Price</div>
                <div className="text-lg font-bold text-white">2.5 TAO</div>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div>
                <div className="text-xs text-slate-400">Total Volume</div>
                <div className="text-lg font-bold text-white">$736K</div>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div>
                <div className="text-xs text-slate-400">Items</div>
                <div className="text-lg font-bold text-white">1,000</div>
              </div>
            </div>
          </div>
          <a
            href="/collection/0x3abFa4d820878522Df211A884216242475183967"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-accent-blue to-accent-green text-white text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            View Collection →
          </a>
        </div>
      </div>

      {/* Filter bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-1 bg-bg-card rounded-xl p-1 border border-white/5">
          {CATEGORIES.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setCategory(value)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200',
                category === value
                  ? 'bg-accent-blue text-white'
                  : 'text-slate-400 hover:text-white'
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <input
            type="text"
            placeholder="Search collections..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-bg-card border border-white/8 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-accent-blue/40 transition-colors"
          />
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Collections grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {collections.map((collection) => (
          <CollectionCard key={collection.address} collection={collection} />
        ))}
      </div>

      {collections.length === 0 && (
        <div className="text-center py-16 text-slate-500 text-sm">
          No collections found.
        </div>
      )}
    </div>
  );
}
