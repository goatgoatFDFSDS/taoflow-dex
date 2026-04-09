'use client';

import { useAccount } from 'wagmi';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useNativeBalance } from '@/hooks/useTokenBalance';
import { useMyPass } from '@/hooks/useMyPass';
import { formatAddress, formatNumber } from '@/lib/utils';
import { EXPLORER } from '@/lib/constants';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Link from 'next/link';

export default function ProfilePage() {
  const { address, isConnected } = useAccount();
  const { balance } = useNativeBalance();
  const { hasPass, passCount } = useMyPass();

  if (!isConnected) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-bg-card border border-white/8 flex items-center justify-center mx-auto">
          <svg className="w-8 h-8 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-white mb-2">Your Profile</h2>
          <p className="text-slate-400 text-sm">Connect your wallet to view your profile, portfolio, and activity.</p>
        </div>
        <ConnectButton.Custom>
          {({ openConnectModal }) => (
            <Button onClick={openConnectModal} size="lg">Connect Wallet</Button>
          )}
        </ConnectButton.Custom>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      {/* Profile header */}
      <div className="p-6 rounded-2xl border border-white/5 bg-bg-card mb-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          {/* Avatar */}
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-blue to-accent-green flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
            {address ? address.slice(2, 4).toUpperCase() : '??'}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-xl font-bold text-white font-mono">
                {address ? formatAddress(address, 6) : '—'}
              </h1>
              {hasPass && (
                <Badge variant="success" dot>Pass Holder</Badge>
              )}
            </div>
            <a
              href={address ? `${EXPLORER}/address/${address}` : '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-accent-blue hover:text-accent-green transition-colors mt-1 inline-block font-mono"
            >
              {address || ''}
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/5">
          {[
            { label: 'TAO Balance', value: `${formatNumber(balance, 4)} TAO` },
            { label: 'Passes', value: hasPass ? passCount.toString() : '0' },
            { label: 'NFTs', value: '—' },
            { label: 'Positions', value: '0' },
          ].map(({ label, value }) => (
            <div key={label}>
              <div className="text-xs text-slate-500 mb-0.5">{label}</div>
              <div className="text-base font-bold text-white">{value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          {
            href: '/swap',
            title: 'Start Trading',
            desc: 'Swap tokens at the best rates',
            icon: '🔄',
          },
          {
            href: '/pools',
            title: 'Provide Liquidity',
            desc: 'Earn fees by adding liquidity',
            icon: '💧',
          },
          {
            href: '/my-pass',
            title: 'TAOflow Pass',
            desc: hasPass ? 'View your active pass' : 'Get your ecosystem pass',
            icon: '🎫',
          },
        ].map(({ href, title, desc, icon }) => (
          <Link key={href} href={href}>
            <div className="p-5 rounded-2xl border border-white/5 bg-bg-card hover:border-white/10 hover:bg-bg-elevated transition-all duration-200 cursor-pointer h-full">
              <div className="text-2xl mb-3">{icon}</div>
              <div className="text-sm font-semibold text-white mb-1">{title}</div>
              <div className="text-xs text-slate-400">{desc}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
