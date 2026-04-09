import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/5 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 sm:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent-blue to-accent-green flex items-center justify-center">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <span className="font-bold text-white">TAOflow</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-[180px]">
              The premier DEX and NFT marketplace on Bittensor EVM.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">Protocol</h4>
            <ul className="space-y-2">
              {[
                { href: '/swap', label: 'Swap' },
                { href: '/pools', label: 'Liquidity Pools' },
                { href: '/nfts', label: 'NFT Marketplace' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">Ecosystem</h4>
            <ul className="space-y-2">
              {[
                { href: '/my-pass', label: 'TAOflow Pass' },
                { href: '/profile', label: 'My Profile' },
                { href: '#', label: 'Bridge' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">Resources</h4>
            <ul className="space-y-2">
              {[
                { href: 'https://evm.taostats.io', label: 'Explorer' },
                { href: '#', label: 'Documentation' },
                { href: '#', label: 'GitHub' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            &copy; 2025 TAOflow. Built on Bittensor EVM (Chain 964).
          </p>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" />
            <span className="text-xs text-slate-500">Bittensor EVM Mainnet</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
