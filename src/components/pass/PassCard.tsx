import Badge from '@/components/ui/Badge';
import { TAOFLOW_PASS_ADDRESS, EXPLORER } from '@/lib/constants';

interface PassCardProps {
  tokenId: number | null;
  isActive: boolean;
}

export default function PassCard({ tokenId, isActive }: PassCardProps) {
  return (
    <div className="relative rounded-2xl overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/20 via-bg-card to-accent-green/10" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 20%, rgba(59,130,246,0.4) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(16,185,129,0.3) 0%, transparent 50%)
          `,
        }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Content */}
      <div className="relative p-6">
        <div className="flex items-start justify-between mb-8">
          <div>
            <div className="text-xs text-slate-400 uppercase tracking-widest mb-1 font-medium">TAOflow</div>
            <div className="text-xl font-bold text-white">Ecosystem Pass</div>
          </div>
          <div className="flex items-center gap-2">
            {isActive ? (
              <Badge variant="success" dot size="md">Active</Badge>
            ) : (
              <Badge variant="warning" dot size="md">Not Owned</Badge>
            )}
          </div>
        </div>

        {/* Token ID display */}
        <div className="mb-8">
          <div className="text-4xl font-bold text-white">
            {tokenId !== null ? `#${tokenId.toString().padStart(4, '0')}` : (
              <span className="text-slate-500">#----</span>
            )}
          </div>
          <div className="text-xs text-slate-400 mt-1">Token ID</div>
        </div>

        {/* Card footer */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500 mb-0.5">Contract</div>
            <a
              href={`${EXPLORER}/token/${TAOFLOW_PASS_ADDRESS}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-accent-blue hover:text-accent-green transition-colors font-mono"
            >
              {TAOFLOW_PASS_ADDRESS.slice(0, 8)}...{TAOFLOW_PASS_ADDRESS.slice(-6)}
            </a>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-blue to-accent-green flex items-center justify-center">
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
