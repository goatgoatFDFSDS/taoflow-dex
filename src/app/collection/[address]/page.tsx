'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCollection } from '@/hooks/useNFTs';
import NFTGrid from '@/components/nft/NFTGrid';
import Badge from '@/components/ui/Badge';
import { formatUSD, getTokenInitials } from '@/lib/utils';
import { MarketplaceFilter } from '@/types/nft';
import { cn } from '@/lib/utils';

const FILTERS: { value: MarketplaceFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'listed', label: 'Listed' },
  { value: 'owned', label: 'My NFTs' },
];

export default function CollectionPage({ params }: { params: { address: string } }) {
  const { collection, nfts } = useCollection(params.address);
  const [filter, setFilter] = useState<MarketplaceFilter>('all');

  if (!collection) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="text-slate-500 text-sm">Collection not found</div>
        <Link href="/nfts" className="text-accent-blue text-sm mt-2 inline-block hover:underline">
          Back to NFTs
        </Link>
      </div>
    );
  }

  const filteredNFTs = nfts.filter((nft) => {
    if (filter === 'listed') return nft.listed;
    return true;
  });

  const listedCount = nfts.filter((n) => n.listed).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
        <Link href="/nfts" className="hover:text-white transition-colors">NFTs</Link>
        <span>/</span>
        <span className="text-slate-300">{collection.name}</span>
      </div>

      {/* Collection header */}
      <div className="relative rounded-2xl overflow-hidden mb-8 border border-white/5">
        <div className="h-32 bg-gradient-to-r from-accent-blue/20 via-bg-card to-accent-green/15" />
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-8 mb-4">
            <div className="w-16 h-16 rounded-2xl border-4 border-bg-card bg-gradient-to-br from-accent-blue to-accent-green flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
              {getTokenInitials(collection.name)}
            </div>
            <div className="flex-1 sm:pb-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl font-bold text-white">{collection.name}</h1>
                {collection.verified && (
                  <div className="w-5 h-5 rounded-full bg-accent-blue flex items-center justify-center" title="Verified">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                )}
                <Badge variant="info">{collection.category}</Badge>
              </div>
            </div>
          </div>

          <p className="text-sm text-slate-400 max-w-2xl mb-6">{collection.description}</p>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Floor Price', value: `${collection.floorPrice} TAO` },
              { label: 'Total Volume', value: formatUSD(collection.totalVolume * 400) },
              { label: 'Items', value: collection.itemCount.toLocaleString() },
              { label: 'Owners', value: collection.ownerCount.toLocaleString() },
            ].map(({ label, value }) => (
              <div key={label} className="p-3.5 rounded-xl bg-bg-secondary border border-white/5">
                <div className="text-xs text-slate-500 mb-0.5">{label}</div>
                <div className="text-base font-bold text-white">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filter bar */}
      <div className="flex items-center gap-1 bg-bg-card rounded-xl p-1 border border-white/5 w-fit mb-6">
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            className={cn(
              'px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200',
              filter === value
                ? 'bg-accent-blue text-white'
                : 'text-slate-400 hover:text-white'
            )}
          >
            {label}
            {value === 'listed' && (
              <span className="ml-1.5 text-xs opacity-70">({listedCount})</span>
            )}
          </button>
        ))}
      </div>

      <NFTGrid nfts={filteredNFTs} />
    </div>
  );
}
