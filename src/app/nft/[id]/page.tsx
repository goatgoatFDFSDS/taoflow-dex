'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useNFT } from '@/hooks/useNFTs';
import { useAccount } from 'wagmi';
import ListNFTModal from '@/components/nft/ListNFTModal';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { formatAddress, getTokenColor, getTokenInitials, timeAgo } from '@/lib/utils';
import { EXPLORER } from '@/lib/constants';
import { cn } from '@/lib/utils';

export default function NFTDetailPage({ params }: { params: { id: string } }) {
  const [listingOpen, setListingOpen] = useState(false);
  const { address } = useAccount();

  // Parse composite ID: collectionAddress-tokenId
  const lastDash = params.id.lastIndexOf('-');
  const collectionAddress = params.id.slice(0, lastDash);
  const tokenId = params.id.slice(lastDash + 1);

  const { nft, collection } = useNFT(collectionAddress, tokenId);

  if (!nft) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="text-slate-500 text-sm">NFT not found</div>
        <Link href="/nfts" className="text-accent-blue text-sm mt-2 inline-block hover:underline">
          Back to NFTs
        </Link>
      </div>
    );
  }

  const isOwner = address?.toLowerCase() === nft.owner.toLowerCase();
  const colors = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444', '#ec4899'];
  const color = colors[parseInt(nft.tokenId) % colors.length];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
        <Link href="/nfts" className="hover:text-white transition-colors">NFTs</Link>
        <span>/</span>
        <Link href={`/collection/${collectionAddress}`} className="hover:text-white transition-colors">
          {collection?.name || formatAddress(collectionAddress)}
        </Link>
        <span>/</span>
        <span className="text-slate-300">#{tokenId}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Image */}
        <div>
          <div
            className="aspect-square rounded-2xl border border-white/8 overflow-hidden flex items-center justify-center"
            style={{
              background: `radial-gradient(circle at 30% 30%, ${color}30, transparent 70%), linear-gradient(135deg, ${color}15, #060912)`,
            }}
          >
            <div className="text-center">
              <div
                className="w-24 h-24 rounded-2xl mx-auto flex items-center justify-center text-white font-bold text-3xl mb-4"
                style={{ background: `linear-gradient(135deg, ${color}, ${color}88)` }}
              >
                {getTokenInitials(nft.collectionName)}
              </div>
              <div className="text-2xl font-bold text-white">{nft.name}</div>
              <div className="text-sm text-slate-400 mt-1">#{nft.tokenId}</div>
            </div>
          </div>
        </div>

        {/* Right: Info */}
        <div className="space-y-5">
          <div>
            <Link href={`/collection/${collectionAddress}`} className="text-sm text-accent-blue hover:text-accent-green transition-colors font-medium">
              {nft.collectionName}
            </Link>
            <h1 className="text-3xl font-bold text-white mt-1">{nft.name}</h1>
          </div>

          {/* Owner */}
          <div className="flex items-center gap-2 text-sm">
            <span className="text-slate-400">Owned by</span>
            <a
              href={`${EXPLORER}/address/${nft.owner}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-blue hover:text-accent-green transition-colors font-mono"
            >
              {isOwner ? 'You' : formatAddress(nft.owner)}
            </a>
          </div>

          {/* Price / listing */}
          <div className="p-5 rounded-2xl border border-white/8 bg-bg-card">
            {nft.listed && nft.price ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-slate-400 mb-0.5">Current Price</div>
                    <div className="text-2xl font-bold text-white">{nft.price} TAO</div>
                    <div className="text-sm text-slate-500">${(nft.price * 400).toFixed(2)}</div>
                  </div>
                  <Badge variant="success" dot size="md">Listed</Badge>
                </div>
                {!isOwner && (
                  <Button
                    fullWidth
                    size="lg"
                    onClick={() => alert('Marketplace contracts not deployed yet — coming soon!')}
                  >
                    Buy Now for {nft.price} TAO
                  </Button>
                )}
              </div>
            ) : (
              <div>
                <div className="text-xs text-slate-400 mb-1">Not Listed</div>
                <div className="text-sm text-slate-300">
                  {nft.lastSalePrice ? `Last sale: ${nft.lastSalePrice} TAO` : 'No sales history'}
                </div>
              </div>
            )}

            {isOwner && (
              <div className="mt-4 pt-4 border-t border-white/5">
                <Button
                  fullWidth
                  variant={nft.listed ? 'secondary' : 'primary'}
                  size="md"
                  onClick={() => nft.listed ? alert('Delist coming soon!') : setListingOpen(true)}
                >
                  {nft.listed ? 'Delist' : 'List for Sale'}
                </Button>
              </div>
            )}
          </div>

          {/* Attributes */}
          {nft.attributes.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Attributes</h3>
              <div className="grid grid-cols-2 gap-2">
                {nft.attributes.map((attr) => (
                  <div
                    key={attr.trait_type}
                    className="p-3 rounded-xl border border-accent-blue/15 bg-accent-blue/5 text-center"
                  >
                    <div className="text-xs text-accent-blue font-medium uppercase tracking-wide mb-0.5">
                      {attr.trait_type}
                    </div>
                    <div className="text-sm font-semibold text-white">{attr.value}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Details */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-white mb-2">Details</h3>
            {[
              { label: 'Token ID', value: `#${nft.tokenId}` },
              { label: 'Contract', value: formatAddress(nft.collectionAddress), link: `${EXPLORER}/token/${nft.collectionAddress}` },
              { label: 'Chain', value: 'Bittensor EVM (964)' },
              { label: 'Minted', value: timeAgo(nft.createdAt) },
            ].map(({ label, value, link }) => (
              <div key={label} className="flex items-center justify-between py-1.5 border-b border-white/5 last:border-0">
                <span className="text-xs text-slate-500">{label}</span>
                {link ? (
                  <a href={link} target="_blank" rel="noopener noreferrer" className="text-xs text-accent-blue hover:text-accent-green transition-colors font-mono">
                    {value}
                  </a>
                ) : (
                  <span className="text-xs text-slate-200 font-medium">{value}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {listingOpen && (
        <ListNFTModal nft={nft} isOpen={listingOpen} onClose={() => setListingOpen(false)} />
      )}
    </div>
  );
}
