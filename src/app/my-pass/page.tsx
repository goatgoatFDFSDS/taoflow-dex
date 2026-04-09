'use client';

import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useMyPass } from '@/hooks/useMyPass';
import PassCard from '@/components/pass/PassCard';
import BenefitItem from '@/components/pass/BenefitItem';
import Button from '@/components/ui/Button';
import { PASS_BENEFITS, TAOFLOW_PASS_ADDRESS, EXPLORER } from '@/lib/constants';
import { Skeleton } from '@/components/ui/Skeleton';
import Link from 'next/link';

export default function MyPassPage() {
  const { isConnected, hasPass, passCount, totalSupply, firstTokenId, isLoading } = useMyPass();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="mb-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-xs text-accent-blue font-medium mb-4">
          <div className="w-1.5 h-1.5 rounded-full bg-accent-blue animate-pulse" />
          Bittensor EVM · Chain 964
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">TAOflow Pass</h1>
        <p className="text-slate-400 max-w-lg mx-auto text-sm leading-relaxed">
          The TAOflow Pass unlocks the full ecosystem. Get zero fees, advanced tools, and exclusive benefits across the entire TAOflow platform.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Pass card + status */}
        <div className="space-y-5">
          {isLoading ? (
            <div className="rounded-2xl border border-white/5 bg-bg-card p-6">
              <Skeleton className="h-48" />
            </div>
          ) : (
            <PassCard tokenId={firstTokenId} isActive={hasPass} />
          )}

          {/* Status panel */}
          {!isConnected ? (
            <div className="p-5 rounded-2xl border border-white/8 bg-bg-card text-center space-y-4">
              <div className="w-12 h-12 rounded-xl bg-accent-blue/10 flex items-center justify-center mx-auto">
                <svg className="w-6 h-6 text-accent-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <p className="text-white font-semibold mb-1">Connect Your Wallet</p>
                <p className="text-slate-400 text-sm">Connect to check if you own a TAOflow Pass.</p>
              </div>
              <ConnectButton.Custom>
                {({ openConnectModal }) => (
                  <Button fullWidth onClick={openConnectModal}>
                    Connect Wallet
                  </Button>
                )}
              </ConnectButton.Custom>
            </div>
          ) : isLoading ? (
            <div className="p-5 rounded-2xl border border-white/5 bg-bg-card">
              <Skeleton className="h-4 w-3/4 mb-2" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ) : hasPass ? (
            <div className="p-5 rounded-2xl border border-accent-green/20 bg-accent-green/5">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-accent-green/15 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-accent-green" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-accent-green font-semibold text-sm">Pass Active</p>
                  <p className="text-slate-400 text-xs mt-0.5">
                    You own {passCount} TAOflow Pass{passCount > 1 ? 'es' : ''}. All benefits are active.
                  </p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-accent-green/10 grid grid-cols-2 gap-3">
                <div>
                  <div className="text-xs text-slate-400">Your Token ID</div>
                  <div className="text-sm font-bold text-white mt-0.5">
                    {firstTokenId !== null ? `#${firstTokenId}` : '—'}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Passes Owned</div>
                  <div className="text-sm font-bold text-white mt-0.5">{passCount}</div>
                </div>
              </div>
              <div className="mt-3">
                <Link href={`/collection/${TAOFLOW_PASS_ADDRESS}`}>
                  <Button variant="outline" size="sm" fullWidth>
                    View in Collection
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <div className="p-5 rounded-2xl border border-white/8 bg-bg-card">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl bg-yellow-500/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">No Pass Found</p>
                  <p className="text-slate-400 text-xs mt-0.5">
                    You don't own a TAOflow Pass. Get one to unlock all benefits.
                  </p>
                </div>
              </div>

              {totalSupply > 0 && (
                <div className="mb-4 p-3 rounded-xl bg-bg-secondary border border-white/5">
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-400">Minted</span>
                    <span className="text-white">{totalSupply.toLocaleString()} / 1,000</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-accent-blue to-accent-green"
                      style={{ width: `${(totalSupply / 1000) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              <a
                href={`${EXPLORER}/token/${TAOFLOW_PASS_ADDRESS}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button fullWidth size="md">
                  Get TAOflow Pass
                </Button>
              </a>
            </div>
          )}

          {/* Supply info */}
          <div className="p-4 rounded-2xl border border-white/5 bg-bg-card">
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Total Supply', value: '1,000' },
                { label: 'Floor Price', value: '2.5 TAO' },
                { label: 'Holders', value: '724' },
              ].map(({ label, value }) => (
                <div key={label} className="text-center">
                  <div className="text-base font-bold text-white">{value}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Benefits */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">Pass Benefits</h2>
            {hasPass && (
              <span className="text-xs text-accent-green font-medium">All active</span>
            )}
          </div>

          <div className="space-y-3">
            {PASS_BENEFITS.map((benefit) => (
              <BenefitItem
                key={benefit.title}
                icon={benefit.icon}
                title={benefit.title}
                description={benefit.description}
                locked={!hasPass && isConnected}
              />
            ))}
          </div>

          {/* Contract */}
          <div className="p-4 rounded-2xl border border-white/5 bg-bg-card">
            <div className="text-xs text-slate-500 mb-1.5">Contract Address</div>
            <a
              href={`${EXPLORER}/token/${TAOFLOW_PASS_ADDRESS}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-accent-blue hover:text-accent-green transition-colors font-mono break-all"
            >
              {TAOFLOW_PASS_ADDRESS}
            </a>
            <div className="flex items-center gap-4 mt-3 pt-3 border-t border-white/5">
              <div>
                <div className="text-xs text-slate-500">Standard</div>
                <div className="text-xs text-white font-medium">ERC-721A</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Chain</div>
                <div className="text-xs text-white font-medium">Bittensor EVM</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Chain ID</div>
                <div className="text-xs text-white font-medium">964</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
