import Link from 'next/link';
import { NFTCollection } from '@/types/nft';
import { formatUSD, getTokenInitials } from '@/lib/utils';
import Badge from '@/components/ui/Badge';

const COLLECTION_COLORS: Record<string, string[]> = {
  '0x3abFa4d820878522Df211A884216242475183967': ['#3b82f6', '#10b981'],
  '0x1111111111111111111111111111111111111111': ['#8b5cf6', '#ec4899'],
  '0x2222222222222222222222222222222222222222': ['#f59e0b', '#ef4444'],
  '0x3333333333333333333333333333333333333333': ['#10b981', '#06b6d4'],
  '0x4444444444444444444444444444444444444444': ['#6366f1', '#8b5cf6'],
  '0x5555555555555555555555555555555555555555': ['#f97316', '#fbbf24'],
};

const CATEGORY_LABELS: Record<string, string> = {
  art: 'Art',
  utility: 'Utility',
  gaming: 'Gaming',
  music: 'Music',
  other: 'Other',
};

export default function CollectionCard({ collection }: { collection: NFTCollection }) {
  const [color1, color2] = COLLECTION_COLORS[collection.address] || ['#3b82f6', '#10b981'];

  return (
    <Link href={`/collection/${collection.address}`}>
      <div className="group rounded-2xl border border-white/5 bg-bg-card hover:border-white/10 hover:bg-bg-elevated transition-all duration-200 overflow-hidden cursor-pointer hover:-translate-y-0.5 shadow-card hover:shadow-card-hover">
        {/* Banner */}
        <div
          className="h-24 relative"
          style={{
            background: `linear-gradient(135deg, ${color1}30, ${color2}20)`,
            borderBottom: `1px solid ${color1}15`,
          }}
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `radial-gradient(circle at 20% 50%, ${color1}, transparent 50%), radial-gradient(circle at 80% 50%, ${color2}, transparent 50%)`,
            }}
          />
        </div>

        {/* Avatar */}
        <div className="px-4 pb-4">
          <div className="flex items-end justify-between -mt-6 mb-3">
            <div
              className="w-12 h-12 rounded-xl border-2 border-bg-card flex items-center justify-center text-white font-bold text-sm"
              style={{ background: `linear-gradient(135deg, ${color1}, ${color2})` }}
            >
              {getTokenInitials(collection.name)}
            </div>
            <div className="flex items-center gap-2 mt-2">
              {collection.verified && (
                <div title="Verified" className="w-5 h-5 rounded-full bg-accent-blue flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              )}
              <Badge variant="info" size="sm">
                {CATEGORY_LABELS[collection.category]}
              </Badge>
            </div>
          </div>

          <h3 className="font-semibold text-white text-sm mb-1 truncate">{collection.name}</h3>
          <p className="text-xs text-slate-500 line-clamp-2 mb-3">{collection.description}</p>

          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/5">
            <div>
              <p className="text-xs text-slate-500">Floor</p>
              <p className="text-sm font-semibold text-white">{collection.floorPrice} TAO</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Volume</p>
              <p className="text-sm font-semibold text-white">{formatUSD(collection.totalVolume * 400)}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Items</p>
              <p className="text-sm font-semibold text-white">{collection.itemCount.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
