'use client';

import Link from 'next/link';
import { NFTItem } from '@/types/nft';
import { formatNumber, getTokenColor, getTokenInitials } from '@/lib/utils';
import Badge from '@/components/ui/Badge';

interface NFTCardProps {
  nft: NFTItem;
}

function NFTPlaceholder({ tokenId, collectionName }: { tokenId: string; collectionName: string }) {
  const colors = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444', '#ec4899'];
  const colorIndex = parseInt(tokenId) % colors.length;
  const color = colors[colorIndex];

  return (
    <div
      className="w-full aspect-square rounded-xl flex items-center justify-center"
      style={{
        background: `radial-gradient(circle at 30% 30%, ${color}30, transparent 70%), linear-gradient(135deg, ${color}15, #060912)`,
        border: `1px solid ${color}20`,
      }}
    >
      <div className="text-center">
        <div
          className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center text-white font-bold text-lg mb-2"
          style={{ background: `linear-gradient(135deg, ${color}, ${color}88)` }}
        >
          {getTokenInitials(collectionName)}
        </div>
        <div className="text-xs text-slate-500">#{tokenId}</div>
      </div>
    </div>
  );
}

export default function NFTCard({ nft }: NFTCardProps) {
  return (
    <Link href={`/nft/${nft.collectionAddress}-${nft.tokenId}`}>
      <div className="group rounded-2xl border border-white/5 bg-bg-card hover:border-white/10 hover:bg-bg-elevated transition-all duration-200 overflow-hidden cursor-pointer hover:-translate-y-0.5 shadow-card hover:shadow-card-hover">
        {/* Image */}
        <div className="relative">
          <NFTPlaceholder tokenId={nft.tokenId} collectionName={nft.collectionName} />
          {nft.listed && (
            <div className="absolute top-2 right-2">
              <Badge variant="success" dot>Listed</Badge>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-3">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="min-w-0">
              <p className="text-xs text-slate-500 truncate">{nft.collectionName}</p>
              <p className="text-sm font-semibold text-white truncate mt-0.5">{nft.name}</p>
            </div>
          </div>

          {nft.listed && nft.price !== undefined ? (
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/5">
              <div>
                <p className="text-xs text-slate-500">Price</p>
                <p className="text-sm font-bold text-white">{nft.price} TAO</p>
              </div>
              <button
                className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-accent-blue to-accent-green text-white text-xs font-semibold opacity-0 group-hover:opacity-100 transition-all duration-200"
                onClick={(e) => {
                  e.preventDefault();
                  alert('Marketplace contracts not deployed yet — coming soon!');
                }}
              >
                Buy
              </button>
            </div>
          ) : (
            <div className="mt-2 pt-2 border-t border-white/5">
              <p className="text-xs text-slate-500">Last sale</p>
              <p className="text-sm font-medium text-slate-300">
                {nft.lastSalePrice ? `${nft.lastSalePrice} TAO` : '—'}
              </p>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
